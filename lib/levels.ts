import levelsData from '@/data/levels.json';

export interface Level {
  level: number;
  name: string;
  minScore: number;
  maxScore: number;
  oneLiner: string;
  description: string;
  nextSteps: string[];
}

export function getLevels(): Level[] {
  return levelsData as Level[];
}

export function getLevelByScore(score: number): Level {
  const levels = getLevels();
  for (let i = levels.length - 1; i >= 0; i--) {
    if (score >= levels[i].minScore) {
      return levels[i];
    }
  }
  return levels[0];
}

export function getLevelByNumber(level: number): Level | undefined {
  return getLevels().find(l => l.level === level);
}
