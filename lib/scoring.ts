import questionsData from '@/data/questions.json';

export interface QuestionOption {
  text: string;
  score: number;
}

export interface Question {
  id: number;
  category: string;
  weight: number;
  question: string;
  options: QuestionOption[];
}

export interface CategoryScore {
  category: string;
  rawScore: number;
  weightedScore: number;
  weight: number;
  maxRaw: number;
}

export interface ScoreResult {
  totalScore: number;
  maxPossible: number;
  categories: CategoryScore[];
  level: number;
  levelName: string;
}

export function calculateScore(answers: Record<number, number>): ScoreResult {
  const questions: Question[] = questionsData as Question[];
  const categories: CategoryScore[] = [];
  let totalWeighted = 0;
  let maxPossible = 0;

  for (const q of questions) {
    const selectedScore = answers[q.id] ?? 0;
    const maxRaw = Math.max(...q.options.map(o => o.score));
    const weighted = selectedScore * q.weight;
    const maxWeighted = maxRaw * q.weight;

    totalWeighted += weighted;
    maxPossible += maxWeighted;

    categories.push({
      category: q.category,
      rawScore: selectedScore,
      weightedScore: weighted,
      weight: q.weight,
      maxRaw,
    });
  }

  const normalizedScore = Math.round((totalWeighted / maxPossible) * 900);
  const level = getLevel(normalizedScore);

  return {
    totalScore: normalizedScore,
    maxPossible: 900,
    categories,
    level: level.level,
    levelName: level.name,
  };
}

function getLevel(score: number): { level: number; name: string } {
  if (score >= 850) return { level: 9, name: 'Frontier' };
  if (score >= 800) return { level: 8, name: 'Autonomous' };
  if (score >= 700) return { level: 7, name: 'Orchestrated' };
  if (score >= 600) return { level: 6, name: 'Multi-Agent' };
  if (score >= 500) return { level: 5, name: 'Automated' };
  if (score >= 400) return { level: 4, name: 'Compounding' };
  if (score >= 300) return { level: 3, name: 'Structured' };
  if (score >= 200) return { level: 2, name: 'Connected' };
  if (score >= 100) return { level: 1, name: 'Curious' };
  return { level: 0, name: 'Unaware' };
}

export function getQuestions(): Question[] {
  return questionsData as Question[];
}
