// Renders [label](/path) inside plain text as a real link.
// Any text without a well-formed [label](/path) pattern is returned
// unchanged, so existing content without links renders exactly as before.
// External (https://) links open in a new tab with rel="noopener".
export function renderRich(text) {
  const parts = String(text).split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m) {
      const isExternal = /^https?:\/\//.test(m[2]);
      return isExternal ? (
        <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">
          {m[1]}
        </a>
      ) : (
        <a key={i} href={m[2]}>
          {m[1]}
        </a>
      );
    }
    return part;
  });
}

export default function RichText({ text }) {
  return <>{renderRich(text)}</>;
}
