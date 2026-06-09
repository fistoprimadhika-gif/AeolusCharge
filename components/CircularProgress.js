'use client';
import { useEffect, useRef } from 'react';

export default function CircularProgress({ percentage = 0, size = 220, strokeWidth = 12, label, sublabel, animate = true }) {
  const circleRef = useRef(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  useEffect(() => {
    if (animate && circleRef.current) {
      circleRef.current.style.setProperty('--stroke-length', circumference);
      circleRef.current.style.setProperty('--stroke-target', offset);
    }
  }, [percentage, animate, circumference, offset]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Outer glow */}
      <div
        className="absolute rounded-full animate-neon-pulse"
        style={{
          width: size + 20,
          height: size + 20,
          background: 'radial-gradient(circle, rgba(78, 222, 163, 0.1) 0%, transparent 70%)',
        }}
      />

      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(46, 52, 71, 0.8)"
          strokeWidth={strokeWidth}
        />
        {/* Progress */}
        <circle
          ref={circleRef}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#4edea3"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animate ? circumference : offset}
          style={{
            animation: animate ? 'stroke-draw 1.5s ease-out forwards' : 'none',
            filter: 'drop-shadow(0 0 8px rgba(78, 222, 163, 0.4))',
          }}
        />
      </svg>

      {/* Center text */}
      <div className="absolute flex flex-col items-center">
        <span className="text-5xl font-bold text-emerald-wind neon-text">{percentage}%</span>
        {sublabel && <span className="text-sm text-on-surface-variant mt-1">{sublabel}</span>}
      </div>
    </div>
  );
}
