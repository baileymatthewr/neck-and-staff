/**
 * The shortcut under a lesson page's opening paragraph: straight to the page's
 * tool for people who already know the background, or "read on" for the rest.
 * The target is an element with id `target` (see ToolAnchor).
 */
export default function JumpTo({ label, target = "explorer", note }: { label: string; target?: string; note?: string }) {
  return (
    <p className="jump-to">
      <a href={`#${target}`} className="jump-to-link">
        {label} <span aria-hidden="true">↓</span>
      </a>
      <span className="jump-to-note">{note ?? "or read on for the background first."}</span>
    </p>
  );
}

/** Marks the tool on a lesson page so JumpTo can scroll to it. */
export function ToolAnchor({ id = "explorer", label, children }: { id?: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className="tool-anchor" aria-label={label}>
      {children}
    </section>
  );
}
