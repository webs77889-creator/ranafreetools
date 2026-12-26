/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/scripts", destination: "/tools", permanent: true },
      // Legacy /category/<slug> URLs (e.g. /category/mathkit, still getting
      // Google clicks) now live under /tools/<slug> — audit 13 Dec 2026.
      { source: "/category/:slug", destination: "/tools/:slug", permanent: true },
      // GTA 6 Clip Maker + Video category removed 13 Dec 2026 (owner decision).
      { source: "/tools/gta-6-clip-maker", destination: "/tools", permanent: true },
      { source: "/tools/video", destination: "/tools", permanent: true },
      // Old URLs Google still knows (GSC check 24 Dec 2026): redirect, don't 404.
      { source: "/tools/video-downloader", destination: "/tools", permanent: true },
      { source: "/tools/time-calculator", destination: "/tools", permanent: true },
    ];
  },
};
export default nextConfig;
