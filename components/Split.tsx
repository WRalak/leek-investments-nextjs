/** Splits a line into per-letter spans (kept together per word) for the reveal animation. */
export function Split({ text, className = "", id }: { text: string; className?: string; id?: string }) {
  const words = text.split(" ");
  return (
    <span className={`sp ${className}`} aria-label={text} id={id} style={{ display: "block" }}>
      <span className="ln" aria-hidden="true">
        {words.map((w, wi) => (
          <span key={wi}>
            <span style={{ whiteSpace: "nowrap", display: "inline-block" }}>
              {[...w].map((c, ci) => (
                <span className="ch" key={ci}>
                  {c}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
