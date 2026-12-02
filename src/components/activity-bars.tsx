/** Twelve-week push activity as bars; the shape is the point, not the counts. */
export function ActivityBars({ weeks, className = "" }: { weeks: number[]; className?: string }) {
  const max = Math.max(1, ...weeks);
  return (
    <div className={`flex h-10 items-end gap-[3px] ${className}`} aria-hidden="true">
      {weeks.map((count, i) => (
        <span
          key={i}
          className={`flex-1 rounded-[2px] ${count > 0 ? "bg-go" : "bg-line"}`}
          style={{ height: `${Math.max(10, (count / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}
