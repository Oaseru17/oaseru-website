interface LevelDistributionProps {
  distribution: Record<number, number>;
  totalParticipants: number;
}

const levelNames: Record<number, string> = {
  0: 'Unaware',
  1: 'Curious',
  2: 'Connected',
  3: 'Structured',
  4: 'Compounding',
  5: 'Automated',
  6: 'Multi-Agent',
  7: 'Orchestrated',
  8: 'Autonomous',
  9: 'Frontier',
};

function getLevelBarColor(level: number): string {
  if (level >= 9) return 'bg-yellow-500';
  if (level >= 7) return 'bg-green-500';
  if (level >= 5) return 'bg-lime-500';
  if (level >= 3) return 'bg-orange-500';
  return 'bg-red-500';
}

export default function LevelDistribution({ distribution, totalParticipants }: LevelDistributionProps) {
  const maxCount = Math.max(...Object.values(distribution), 1);

  return (
    <div className="space-y-2">
      {Array.from({ length: 10 }, (_, i) => i).map((level) => {
        const count = distribution[level] || 0;
        const pct = totalParticipants > 0 ? (count / maxCount) * 100 : 0;

        return (
          <div key={level} className="flex items-center gap-3">
            <div className="w-28 text-sm text-[#999] flex-shrink-0">
              L{level} {levelNames[level]}
            </div>
            <div className="flex-1 h-6 bg-white/5 rounded overflow-hidden">
              <div
                className={`h-full rounded transition-all duration-500 ${getLevelBarColor(level)}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="w-8 text-sm text-right text-white font-medium">{count}</div>
          </div>
        );
      })}
    </div>
  );
}
