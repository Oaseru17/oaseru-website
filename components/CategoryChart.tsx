import type { CategoryScore } from '@/lib/scoring';

interface CategoryChartProps {
  categories: CategoryScore[];
}

function getCategoryColor(score: number, max: number): string {
  const pct = max > 0 ? score / max : 0;
  if (pct >= 0.8) return 'bg-green-500';
  if (pct >= 0.5) return 'bg-lime-500';
  if (pct >= 0.3) return 'bg-orange-500';
  return 'bg-red-500';
}

export default function CategoryChart({ categories }: CategoryChartProps) {
  return (
    <div className="space-y-3">
      {categories.map((cat) => {
        const maxWeighted = cat.maxRaw * cat.weight;
        const pct = maxWeighted > 0 ? (cat.weightedScore / maxWeighted) * 100 : 0;
        return (
          <div key={cat.category}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-[#999]">{cat.category}</span>
              <span className="text-white font-medium">{Math.round(cat.weightedScore)}/{Math.round(maxWeighted)}</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${getCategoryColor(cat.weightedScore, maxWeighted)}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
