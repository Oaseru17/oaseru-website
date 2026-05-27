'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { calculateScore } from '@/lib/scoring';
import ScoreGauge from '@/components/ScoreGauge';
import LevelBadge from '@/components/LevelBadge';
import CategoryChart from '@/components/CategoryChart';

function CodableResultsContent() {
  const searchParams = useSearchParams();
  const encoded = searchParams.get('a');

  if (!encoded) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">No Results Found</h1>
          <p className="text-[#999]">Complete the quiz to see your results.</p>
          <Link
            href="/codable/join"
            className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            Take the Quiz
          </Link>
        </div>
      </main>
    );
  }

  let answers: Record<number, number>;
  try {
    answers = JSON.parse(atob(encoded));
  } catch {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Invalid Results</h1>
          <Link
            href="/codable/join"
            className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold px-8 py-3 rounded-xl transition-colors"
          >
            Retake the Quiz
          </Link>
        </div>
      </main>
    );
  }

  const result = calculateScore(answers);

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-6 py-12">
      <div className="max-w-lg mx-auto space-y-10">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Your Audit Results</h1>
          <p className="text-[#999]">Agentic Engineering Level</p>
        </div>

        <div className="flex justify-center">
          <ScoreGauge score={result.totalScore} />
        </div>

        <div className="flex justify-center">
          <LevelBadge level={result.level} name={result.levelName} size="lg" />
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Category Breakdown</h2>
          <CategoryChart categories={result.categories} />
        </div>

        <div className="text-center pt-4">
          <Link
            href="/codable/scoreboard"
            className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold text-lg px-10 py-4 rounded-xl transition-colors duration-200"
          >
            See Where You Rank
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function CodableResultsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center">
          <p className="text-[#999]">Loading results...</p>
        </main>
      }
    >
      <CodableResultsContent />
    </Suspense>
  );
}
