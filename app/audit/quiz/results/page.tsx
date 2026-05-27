'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState, Suspense } from 'react';
import Link from 'next/link';
import { calculateScore } from '@/lib/scoring';
import { getLevelByScore } from '@/lib/levels';
import ScoreGauge from '@/components/ScoreGauge';
import LevelBadge from '@/components/LevelBadge';
import CategoryChart from '@/components/CategoryChart';

function ResultsContent() {
  const searchParams = useSearchParams();
  const [displayName, setDisplayName] = useState('');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const firebaseConfigured = typeof process !== 'undefined' && !!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

  const result = useMemo(() => {
    const encoded = searchParams.get('a');
    if (!encoded) return null;

    try {
      const answers = JSON.parse(atob(encoded)) as Record<number, number>;
      return calculateScore(answers);
    } catch {
      return null;
    }
  }, [searchParams]);

  const level = useMemo(() => {
    if (!result) return null;
    return getLevelByScore(result.totalScore);
  }, [result]);

  const lowestCategories = useMemo(() => {
    if (!result) return [];

    const withPercentage = result.categories.map((cat) => {
      const maxWeighted = cat.maxRaw * cat.weight;
      const pct = maxWeighted > 0 ? cat.weightedScore / maxWeighted : 0;
      return { ...cat, pct };
    });

    return withPercentage
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 3);
  }, [result]);

  if (!result || !level) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <p className="text-xl text-[#999]">No results found.</p>
          <Link
            href="/audit/quiz"
            className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            Take the Audit
          </Link>
        </div>
      </main>
    );
  }

  async function handleSave() {
    if (!result || !displayName.trim()) return;

    setSaveState('saving');
    try {
      const { saveScore } = await import('@/lib/storage');
      const categoriesMap: Record<string, number> = {};
      for (const cat of result.categories) {
        categoriesMap[cat.category] = cat.weightedScore;
      }

      await saveScore({
        username: displayName.trim(),
        score: result.totalScore,
        level: result.level,
        levelName: result.levelName,
        categories: categoriesMap,
        timestamp: Date.now(),
      });

      setSaveState('saved');
    } catch {
      setSaveState('error');
    }
  }

  function handleShare() {
    const text = `I scored ${result!.totalScore}/900 (Level ${result!.level}: ${result!.levelName}) on the Agentic Engineering Audit! Take yours at oaseru.dev/audit`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-6 py-12">
      <div className="max-w-2xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold">Your Results</h1>
          <p className="text-[#999]">Agentic Engineering Audit</p>
        </div>

        <div className="flex flex-col items-center">
          <ScoreGauge score={result.totalScore} />
        </div>

        <div className="flex justify-center">
          <LevelBadge level={result.level} name={result.levelName} size="lg" />
        </div>

        <p className="text-center text-[#999] text-lg max-w-lg mx-auto leading-relaxed">
          {level.description}
        </p>

        <div>
          <h2 className="text-xl font-bold mb-4">Category Breakdown</h2>
          <CategoryChart categories={result.categories} />
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Top 3 Areas to Improve</h2>
          <div className="space-y-4">
            {lowestCategories.map((cat, i) => (
              <div
                key={cat.category}
                className="border border-white/10 rounded-xl p-4 bg-white/5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[#ff0066] font-bold text-sm">#{i + 1}</span>
                  <span className="font-semibold">{cat.category}</span>
                  <span className="text-[#999] text-sm ml-auto">
                    {Math.round(cat.pct * 100)}%
                  </span>
                </div>
                {level.nextSteps[i] && (
                  <p className="text-[#999] text-sm leading-relaxed">
                    {level.nextSteps[i]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 space-y-6">
          <h2 className="text-xl font-bold">Actions</h2>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleShare}
              className="flex-1 border border-white/10 hover:border-white/20 hover:bg-white/5 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              {copied ? 'Copied!' : 'Share Result'}
            </button>
          </div>

          <div className="text-center pt-4">
            <Link
              href="/audit/quiz"
              className="text-[#999] hover:text-white text-sm transition-colors"
            >
              Retake the audit
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center">
          <p className="text-[#999]">Loading results...</p>
        </main>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
