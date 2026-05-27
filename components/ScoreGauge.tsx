'use client';

interface ScoreGaugeProps {
  score: number;
  maxScore?: number;
}

function getScoreColor(score: number): string {
  if (score >= 900) return '#FFD700';
  if (score >= 700) return '#22c55e';
  if (score >= 500) return '#84cc16';
  if (score >= 300) return '#f97316';
  return '#ef4444';
}

export default function ScoreGauge({ score, maxScore = 900 }: ScoreGaugeProps) {
  const percentage = Math.min(score / maxScore, 1);
  const color = getScoreColor(score);

  const radius = 120;
  const strokeWidth = 16;
  const center = 140;
  const startAngle = -210;
  const endAngle = 30;
  const totalAngle = endAngle - startAngle;
  const filledAngle = startAngle + totalAngle * percentage;

  function polarToCartesian(angle: number) {
    const rad = (angle * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(rad),
      y: center + radius * Math.sin(rad),
    };
  }

  const bgStart = polarToCartesian(startAngle);
  const bgEnd = polarToCartesian(endAngle);
  const fillEnd = polarToCartesian(filledAngle);
  const largeArcBg = totalAngle > 180 ? 1 : 0;
  const largeArcFill = (filledAngle - startAngle) > 180 ? 1 : 0;

  return (
    <div className="flex flex-col items-center">
      <svg width="280" height="220" viewBox="0 0 280 220">
        <path
          d={`M ${bgStart.x} ${bgStart.y} A ${radius} ${radius} 0 ${largeArcBg} 1 ${bgEnd.x} ${bgEnd.y}`}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {percentage > 0 && (
          <path
            d={`M ${bgStart.x} ${bgStart.y} A ${radius} ${radius} 0 ${largeArcFill} 1 ${fillEnd.x} ${fillEnd.y}`}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        )}
        <text x={center} y={center - 10} textAnchor="middle" fill="white" fontSize="48" fontWeight="700">
          {score}
        </text>
        <text x={center} y={center + 20} textAnchor="middle" fill="#999" fontSize="14">
          out of {maxScore}
        </text>
      </svg>
    </div>
  );
}
