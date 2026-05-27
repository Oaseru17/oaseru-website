interface LevelBadgeProps {
  level: number;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

function getLevelColor(level: number): string {
  if (level >= 9) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
  if (level >= 7) return 'bg-green-500/20 text-green-400 border-green-500/30';
  if (level >= 5) return 'bg-lime-500/20 text-lime-400 border-lime-500/30';
  if (level >= 3) return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
  return 'bg-red-500/20 text-red-400 border-red-500/30';
}

export default function LevelBadge({ level, name, size = 'md' }: LevelBadgeProps) {
  const colorClasses = getLevelColor(level);
  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-semibold ${colorClasses} ${sizeClasses[size]}`}>
      <span>L{level}</span>
      <span className="opacity-60">|</span>
      <span>{name}</span>
    </span>
  );
}
