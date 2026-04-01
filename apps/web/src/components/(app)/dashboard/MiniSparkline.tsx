'use client';

import { motion } from 'framer-motion';

type MiniSparklineProps = {
  data?: number[];
  color?: string;
  trend?: 'up' | 'down';
};

export default function MiniSparkline({ 
  data = [30, 45, 35, 50, 40, 60, 45, 55, 50, 65, 55, 70],
  color = '#ef4444',
  trend = 'down'
}: MiniSparklineProps) {
  const width = 80;
  const height = 24;
  const padding = 2;
  
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');
  
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <motion.polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
      />
    </svg>
  );
}
