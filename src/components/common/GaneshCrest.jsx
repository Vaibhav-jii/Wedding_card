import React from 'react';

/**
 * Refined calligraphic Lord Ganesha line-art & filigree emblem
 * used in the Hero banner sky crest and the Wedding Functions burgundy cover.
 */
export function GaneshCrest({ className = '', size = 44 }) {
  return (
    <svg
      className={`ganesh-crest ${className}`}
      viewBox="0 0 80 86"
      width={size}
      height={Math.round(size * 1.075)}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Mukut crown tiers */}
        <path d="M40 8 L45 18 L35 18 Z" fill="currentColor" opacity="0.9" />
        <path d="M31 24 C34 16, 46 16, 49 24" strokeWidth="2.4" />
        <path d="M27 29 C32 22, 48 22, 53 29" strokeWidth="2.1" />
        {/* Tilak mark */}
        <path d="M37.5 29 C38 33, 42 33, 42.5 29" strokeWidth="1.6" />
        <circle cx="40" cy="31" r="1.2" fill="currentColor" />
        {/* Graceful sweeping head & forehead contour forming Ganesha silhouette */}
        <path
          d="M27 33 C20 35, 16 42, 19 50 C22 57, 29 56, 31 50"
          strokeWidth="2.4"
        />
        <path
          d="M53 33 C60 35, 64 42, 61 50 C58 57, 51 56, 49 50"
          strokeWidth="2.4"
        />
        {/* Trunk descending and curling gracefully */}
        <path
          d="M36 35 C37 44, 38 51, 35 58 C33 63, 27 64, 26 59 C25.5 56, 28.5 55, 30 57"
          strokeWidth="3"
        />
        {/* Tusk accent */}
        <path d="M43 44 C46 47, 46 51, 43 52" strokeWidth="2" />
        {/* Gentle almond eyes */}
        <path d="M31 38 Q33.5 36.5 36 38" strokeWidth="1.5" />
        <path d="M44 38 Q46.5 36.5 49 38" strokeWidth="1.5" />
        {/* Decorative lower garland / seated flourish */}
        <path
          d="M25 65 C31 73, 49 73, 55 65"
          strokeWidth="2.2"
        />
        <path
          d="M29 71 C35 77, 45 77, 51 71"
          strokeWidth="1.5"
          opacity="0.82"
        />
        <circle cx="40" cy="79" r="2.2" fill="currentColor" opacity="0.85" />
      </g>
    </svg>
  );
}
