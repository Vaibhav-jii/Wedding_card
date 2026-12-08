import React, { useEffect, useRef } from 'react';
import { initFloatingPetalsAnimation } from '../../animations/ambientAnimations';
import './FloatingPetals.css';

const PETAL_CONFIGS = [
  { id: 1, x: '8%', size: 12, tone: 'rose', rot: 25 },
  { id: 2, x: '22%', size: 15, tone: 'blush', rot: -15 },
  { id: 3, x: '38%', size: 11, tone: 'crimson', rot: 40 },
  { id: 4, x: '54%', size: 14, tone: 'rose', rot: -32 },
  { id: 5, x: '68%', size: 12, tone: 'blush', rot: 18 },
  { id: 6, x: '84%', size: 16, tone: 'crimson', rot: -22 },
  { id: 7, x: '15%', size: 13, tone: 'blush', rot: 55 },
  { id: 8, x: '76%', size: 11, tone: 'rose', rot: -45 },
];

export function FloatingPetals({ hidden = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    return initFloatingPetalsAnimation(containerRef.current);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`floating-petals ${hidden ? 'floating-petals--hidden' : ''}`}
      aria-hidden="true"
    >
      {PETAL_CONFIGS.map((p) => (
        <svg
          key={p.id}
          className={`floating-petal floating-petal--${p.tone}`}
          style={{ left: p.x, width: `${p.size}px`, height: `${p.size * 1.25}px` }}
          viewBox="0 0 24 30"
        >
          <path d="M12 2 C19 6, 23 14, 19 23 C15 28, 7 29, 4 22 C1 15, 5 6, 12 2 Z" />
        </svg>
      ))}
    </div>
  );
}
