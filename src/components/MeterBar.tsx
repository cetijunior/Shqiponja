interface MeterBarProps {
  score: number;
  height?: 'sm' | 'md';
}

export default function MeterBar({ score, height = 'md' }: MeterBarProps) {
  const pct = Math.min(100, Math.max(0, ((score + 100) / 200) * 100));
  const color =
    score >= 60  ? '#16a34a' :
    score >= 30  ? '#4ade80' :
    score >= -30 ? '#d1d5db' :
    score >= -60 ? '#f97316' :
    '#dc2626';

  const h = height === 'sm' ? 'h-1' : 'h-1.5';

  return (
    <div className={`score-bar-track ${h}`}>
      <div
        className={`${h} rounded-full transition-all duration-700`}
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}
