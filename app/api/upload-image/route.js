// POST /api/upload-image — uploads a photo to ImgBB and returns its URL,
// so the QR Code Generator's Image mode can put the link in a QR code.
// The ImgBB API key lives in the Vercel environment variable IMGBB_API_KEY
// and is NEVER sent to the browser or stored in the repo. The client
// compresses the photo (max 1600px) before sending it here.
export async function POST(req) {
  try {
    const body = await req.json();
    const image = body && body.image;
    if (!image || typeof image !== "string") {
      return Response.json({ error: "No image provided." }, { status: 400 });
    }
    const base64 = image.includes(",") ? image.split(",")[1] : image;
    // ~6 MB of base64 after the client-side compression is already generous.
    if (base64.length > 8000000) {
      return Response.json({ error: "That image is too large after compression." }, { status: 400 });
    }
    const key = process.env.IMGBB_API_KEY;
    if (!key) {
      return Response.json({ error: "Image upload is not configured yet." }, { status: 500 });
    }
    const form = new URLSearchParams();
    form.set("image", base64);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, {
      method: "POST",
      body: form,
    });
    const out = await res.json();
    if (!res.ok || !out || !out.data || !out.data.url) {
      const msg = (out && out.error && out.error.message) || "Upload failed.";
      return Response.json({ error: msg }, { status: 502 });
    }
    return Response.json({ url: out.data.url });
  } catch (e) {
    return Response.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}
