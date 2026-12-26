// Video category removed 13 Dec 2026. next.config.mjs redirects
// /tools/video -> /tools before this page can ever render; the stub only
// exists because the snapshot-push workflow cannot delete repo files.
export const metadata = { robots: { index: false, follow: false } };

export default function VideoRemovedPage() {
  return (
    <section>
      <h1>Video tools</h1>
      <p>This category has moved. <a href="/tools">Browse all free tools</a>.</p>
    </section>
  );
}
