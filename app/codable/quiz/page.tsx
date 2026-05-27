'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import questions from '@/data/questions.json';
import { calculateScore } from '@/lib/scoring';
import ProgressBar from '@/components/ProgressBar';
import QuizQuestion from '@/components/QuizQuestion';
import type { Question } from '@/lib/scoring';

const typedQuestions = questions as Question[];

export default function CodableQuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const [username, setUsername] = useState('');
  const [entryId, setEntryId] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedUsername = sessionStorage.getItem('codable_username');
    const storedEntryId = sessionStorage.getItem('codable_entry_id');

    if (!storedUsername || !storedEntryId) {
      router.replace('/codable/join');
      return;
    }

    setUsername(storedUsername);
    setEntryId(storedEntryId);
    setReady(true);

    (async () => {
      try {
        const { updateCodableEntry } = await import('@/lib/storage');
        await updateCodableEntry(storedEntryId, { status: 'answering' });
      } catch (err) {
        console.error('Failed to update status:', err);
      }
    })();
  }, [router]);

  const handleSelect = useCallback((score: number, index: number) => {
    if (transitioning) return;

    const question = typedQuestions[currentQuestion];
    setSelectedIndex(index);
    setTransitioning(true);

    const updatedAnswers = { ...answers, [question.id]: score };
    setAnswers(updatedAnswers);

    setTimeout(async () => {
      if (currentQuestion < typedQuestions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedIndex(null);
        setTransitioning(false);
      } else {
        const result = calculateScore(updatedAnswers);

        const categoryMap: Record<string, number> = {};
        for (const cat of result.categories) {
          categoryMap[cat.category] = cat.weightedScore;
        }

        try {
          const { updateCodableEntry } = await import('@/lib/storage');
          await updateCodableEntry(entryId, {
            status: 'submitted',
            score: result.totalScore,
            level: result.level,
            levelName: result.levelName,
            categories: categoryMap,
            submittedAt: Date.now(),
          });
        } catch (err) {
          console.error('Failed to submit results:', err);
        }

        const encoded = btoa(JSON.stringify(updatedAnswers));
        router.push(`/codable/results?a=${encoded}`);
      }
    }, 500);
  }, [currentQuestion, answers, transitioning, router, entryId]);

  if (!ready) {
    return (
      <main className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center">
        <p className="text-[#999]">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white flex flex-col px-6 py-12">
      <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[#999] text-sm">Playing as <span className="text-white font-medium">{username}</span></span>
        </div>

        <div className="mb-10">
          <ProgressBar current={currentQuestion + 1} total={typedQuestions.length} />
        </div>

        <div className="flex-1 flex items-center">
          <QuizQuestion
            question={typedQuestions[currentQuestion]}
            selectedIndex={selectedIndex}
            onSelect={handleSelect}
          />
        </div>
      </div>
    </main>
  );
}
