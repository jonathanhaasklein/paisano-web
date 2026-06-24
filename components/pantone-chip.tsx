export function PantoneChip({ color, code }: { color: "orange" | "blue"; code: string }) {
  const bg = color === "orange" ? "bg-accent-orange" : "bg-accent-blue";
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/60">
      <span className={`h-2.5 w-2.5 ${bg}`} aria-hidden />
      PMS {code}
    </span>
  );
}
