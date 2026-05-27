'use client';

import type { Question } from '@/lib/scoring';

interface QuizQuestionProps {
  question: Question;
  selectedIndex: number | null;
  onSelect: (score: number, index: number) => void;
}

export default function QuizQuestion({ question, selectedIndex, onSelect }: QuizQuestionProps) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-sm text-[#999] uppercase tracking-wider mb-3 font-medium">
        {question.category}
      </div>
      <h2 className="text-xl md:text-2xl font-bold mb-8 leading-tight">
        {question.question}
      </h2>
      <div className="space-y-3">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(option.score, idx)}
            className={`w-full text-left p-4 md:p-5 rounded-xl border transition-all duration-200 text-base md:text-lg ${
              selectedIndex === idx
                ? 'border-green-500 bg-green-500/10 text-white'
                : 'border-white/10 bg-white/5 text-[#ccc] hover:border-white/20 hover:bg-white/8'
            }`}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
