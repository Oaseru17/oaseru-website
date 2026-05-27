'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import LevelBadge from '@/components/LevelBadge';
import LevelDistribution from '@/components/LevelDistribution';
import type { ScoreEntry } from '@/lib/storage';
import { getLevelByScore } from '@/lib/levels';

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<ScoreEntry[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [firebaseConfigured, setFirebaseConfigured] = useState(false);

  useEffect(() => {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) {
      setLoading(false);
      return;
    }

    setFirebaseConfigured(true);

    (async () => {
      try {
        const { getLeaderboard, getScoreCount } = await import('@/lib/storage');
        const [leaderboard, count] = await Promise.all([
          getLeaderboard('scores-public', 10),
          getScoreCount(),
        ]);
        setEntries(leaderboard);
        setTotalCount(count);
      } catch {
        setEntries([]);
        setTotalCount(0);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const distribution = entries.reduce<Record<number, number>>((acc, entry) => {
    const lvl = entry.level ?? getLevelByScore(entry.score).level;
    acc[lvl] = (acc[lvl] || 0) + 1;
    return acc;
  }, {});

  if (loading) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center">
        <p className="text-[#999]">Loading leaderboard...</p>
      </main>
    );
  }

  if (!firebaseConfigured) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center space-y-6 max-w-md">
          <h1 className="text-3xl md:text-4xl font-bold">Leaderboard</h1>
          <p className="text-[#999] text-lg">
            Leaderboard coming soon &mdash; configure Firebase to enable.
          </p>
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

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold">Leaderboard</h1>
          <p className="text-[#999]">
            {totalCount.toLocaleString()} total {totalCount === 1 ? 'assessment' : 'assessments'}
          </p>
        </div>

        {entries.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-4 text-[#999]">Level Distribution</h2>
            <LevelDistribution distribution={distribution} totalParticipants={entries.length} />
          </div>
        )}

        <div>
          <h2 className="text-lg font-bold mb-4 text-[#999]">Top 10</h2>
          {entries.length === 0 ? (
            <p className="text-[#999] text-center py-8">
              No scores yet. Be the first!
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 text-[#999] text-sm text-left">
                    <th className="pb-3 pr-4 w-12">#</th>
                    <th className="pb-3 pr-4">Name</th>
                    <th className="pb-3 pr-4 text-right">Score</th>
                    <th className="pb-3 pr-4">Level</th>
                    <th className="pb-3 text-right hidden sm:table-cell">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry, i) => {
                    const lvl = entry.level !== undefined
                      ? { level: entry.level, name: entry.levelName || getLevelByScore(entry.score).name }
                      : getLevelByScore(entry.score);

                    return (
                      <tr
                        key={entry.id || i}
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 pr-4 text-[#999] font-medium">{i + 1}</td>
                        <td className="py-4 pr-4 font-semibold">{entry.username}</td>
                        <td className="py-4 pr-4 text-right font-bold tabular-nums">
                          {entry.score}
                        </td>
                        <td className="py-4 pr-4">
                          <LevelBadge level={lvl.level} name={lvl.name} size="sm" />
                        </td>
                        <td className="py-4 text-right text-[#999] text-sm hidden sm:table-cell">
                          {entry.timestamp ? formatDate(entry.timestamp) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/audit/quiz"
            className="inline-block bg-[#ff0066] hover:bg-[#e6005c] text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg"
          >
            Where do you stand?
          </Link>
        </div>
      </div>
    </main>
  );
}
