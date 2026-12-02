/** Renders `backticked` spans in plain content strings as inline code. */
export function InlineCode({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <code key={i} className="rounded bg-apron px-1.5 py-0.5 font-mono text-[0.88em] text-ink">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}
