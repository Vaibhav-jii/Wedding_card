import React from 'react';

export function DiamondDivider({ className = '' }) {
  return (
    <svg
      className={`diamond-divider ${className}`}
      viewBox="0 0 28 28"
      width="16"
      height="16"
      aria-hidden="true"
    >
      <g fill="currentColor">
        {/* Central diamond */}
        <polygon points="14,5 23,14 14,23 5,14" opacity="0.22" />
        {/* Outer quatrefoil/diamond filigree */}
        <path
          d="M14 2.5 L17.2 10.8 L25.5 14 L17.2 17.2 L14 25.5 L10.8 17.2 L2.5 14 L10.8 10.8 Z"
          opacity="0.88"
        />
        {/* Inner highlight diamond */}
        <polygon points="14,9.2 18.8,14 14,18.8 9.2,14" fill="#dfd5c5" opacity="0.7" />
        <circle cx="14" cy="14" r="1.7" opacity="0.95" />
        {/* Tiny cardinal beads */}
        <circle cx="14" cy="1.8" r="1" opacity="0.65" />
        <circle cx="14" cy="26.2" r="1" opacity="0.65" />
        <circle cx="1.8" cy="14" r="1" opacity="0.65" />
        <circle cx="26.2" cy="14" r="1" opacity="0.65" />
      </g>
    </svg>
  );
}
