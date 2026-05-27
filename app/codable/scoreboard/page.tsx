'use client';

import { useEffect, useState } from 'react';
import type { CodableEntry } from '@/lib/storage';
import { getLevelByNumber } from '@/lib/levels';
import LevelBadge from '@/components/LevelBadge';
import LevelDistribution from '@/components/LevelDistribution';

export default function CodableScoreboardPage() {
  const [entries, setEntries] = useState<CodableEntry[]>([]);
  const [firebaseAvailable, setFirebaseAvailable] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) {
      setLoading(false);
      return;
    }

    setFirebaseAvailable(true);

    let unsubscribe: (() => void) | undefined;

    (async () => {
      try {
        const { subscribeToCodable } = await import('@/lib/storage');
        unsubscribe = subscribeToCodable((data) => {
          setEntries(data);
          setLoading(false);
        });
      } catch {
        setLoading(false);
      }
    })();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  if (!firebaseAvailable && !loading) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold">Scoreboard Unavailable</h1>
          <p className="text-[#999] text-lg max-w-md">
            Configure Firebase to enable the live scoreboard.
          </p>
        </div>
      </main>
    );
  }

  const submitted = entries.filter((e) => e.status === 'submitted' && e.score !== undefined);
  const ranked = [...submitted].sort((a, b) => (b.score || 0) - (a.score || 0));
  const top10 = ranked.slice(0, 10);

  const distribution: Record<number, number> = {};
  for (const entry of submitted) {
    const level = entry.level ?? 0;
    distribution[level] = (distribution[level] || 0) + 1;
  }

  let lowestLevel: number | null = null;
  let highestLevel: number | null = null;
  for (const entry of submitted) {
    const level = entry.level ?? 0;
    if (lowestLevel === null || level < lowestLevel) lowestLevel = level;
    if (highestLevel === null || level > highestLevel) highestLevel = level;
  }

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-6 py-12">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            Live Scoreboard
          </h1>
          <p className="text-[#999] text-lg">Codable Conference</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-[#999] text-lg">Connecting to live data...</p>
          </div>
        ) : (
          <>
            {/* Submission count */}
            <div className="text-center">
              <div className="text-6xl md:text-7xl font-bold text-[#ff0066]">
                {submitted.length}
              </div>
              <div className="text-[#999] text-xl mt-1">
                {submitted.length === 1 ? 'Submission' : 'Submissions'}
              </div>
            </div>

            {/* Level distribution */}
            {submitted.length > 0 && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-6">Level Distribution</h2>
                <LevelDistribution
                  distribution={distribution}
                  totalParticipants={submitted.length}
                />
              </div>
            )}

            {/* Callouts */}
            {submitted.length > 0 && lowestLevel !== null && highestLevel !== null && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                  <div className="text-[#999] text-sm uppercase tracking-wider mb-2">Lowest Level</div>
                  <div className="text-2xl font-bold">
                    L{lowestLevel} <span className="text-[#999] font-normal">({getLevelByNumber(lowestLevel)?.name})</span>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
                  <div className="text-[#999] text-sm uppercase tracking-wider mb-2">Highest Level</div>
                  <div className="text-2xl font-bold">
                    L{highestLevel} <span className="text-[#999] font-normal">({getLevelByNumber(highestLevel)?.name})</span>
                  </div>
                </div>
              </div>
            )}

            {/* Top 10 */}
            {top10.length > 0 && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-6">Top 10</h2>
                <div className="space-y-3">
                  {top10.map((entry, idx) => (
                    <div
                      key={entry.id}
                      className="flex items-center gap-4 px-4 py-3 rounded-lg bg-white/5"
                    >
                      <span className={`text-2xl font-bold w-8 text-center flex-shrink-0 ${
                        idx === 0 ? 'text-yellow-400' :
                        idx === 1 ? 'text-gray-300' :
                        idx === 2 ? 'text-orange-400' :
                        'text-[#999]'
                      }`}>
                        {idx + 1}
                      </span>
                      <span className="text-white font-medium text-lg flex-1 truncate">
                        {entry.username}
                      </span>
                      <span className="text-white font-bold text-lg flex-shrink-0 mr-3">
                        {entry.score}
                      </span>
                      <div className="flex-shrink-0">
                        <LevelBadge
                          level={entry.level ?? 0}
                          name={entry.levelName ?? getLevelByNumber(entry.level ?? 0)?.name ?? 'Unknown'}
                          size="sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {submitted.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[#999] text-lg">Waiting for submissions...</p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
