'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import questions from '@/data/questions.json';
import ProgressBar from '@/components/ProgressBar';
import QuizQuestion from '@/components/QuizQuestion';
import type { Question } from '@/lib/scoring';

const typedQuestions = questions as Question[];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const handleSelect = useCallback((score: number, index: number) => {
    if (transitioning) return;

    const question = typedQuestions[currentQuestion];
    setSelectedIndex(index);
    setTransitioning(true);

    const updatedAnswers = { ...answers, [question.id]: score };
    setAnswers(updatedAnswers);

    setTimeout(() => {
      if (currentQuestion < typedQuestions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedIndex(null);
        setTransitioning(false);
      } else {
        const encoded = btoa(JSON.stringify(updatedAnswers));
        router.push(`/audit/quiz/results?a=${encoded}`);
      }
    }, 500);
  }, [currentQuestion, answers, transitioning, router]);

  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white flex flex-col px-6 py-12">
      <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col">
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
