const leaves = Array.from({ length: 10 }, (_, i) => {
  const x = i * 32 + 5;
  return i % 2 === 0
    ? `M${x} 28 Q${x} 9 ${x + 25} 5 Q${x + 25} 24 ${x} 28Z`
    : `M${x} 28 Q${x} 47 ${x + 25} 51 Q${x + 25} 32 ${x} 28Z`;
}).join(" ");

function Branch({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 320 56" className={className} style={style}>
      <path d="M3 28 H317" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d={leaves} fill="currentColor" />
    </svg>
  );
}

/**
 * Progress drawn as a growing branch: ten leaves, one for each tenth of the goal.
 * It is hidden from screen readers, so always show the percentage as text beside it.
 */
export default function GrowthBar({ percent }: { percent: number }) {
  const shown = Math.min(Math.max(percent, 0), 100);
  return (
    <div aria-hidden className="relative">
      <Branch className="block w-full text-green-200" />
      <Branch
        className="branch-grow absolute inset-0 w-full text-primary"
        style={{ clipPath: `inset(0 ${100 - shown}% 0 0)` }}
      />
    </div>
  );
}
