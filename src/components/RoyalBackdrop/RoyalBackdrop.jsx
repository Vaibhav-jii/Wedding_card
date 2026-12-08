import React from 'react';
import './RoyalBackdrop.css';

export function RoyalBackdrop() {
  return (
    <div className="royal-backdrop" aria-hidden="true">
      <div className="royal-backdrop__glow" />

      {/* Upper scalloped Mughal arch border */}
      <svg
        className="royal-backdrop__arch"
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mughalGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9d7730" stopOpacity="0.3" />
            <stop offset="30%" stopColor="#dfc074" stopOpacity="0.78" />
            <stop offset="50%" stopColor="#f7e3a8" stopOpacity="0.92" />
            <stop offset="70%" stopColor="#dfc074" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#9d7730" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <line
          x1="0"
          y1="16"
          x2="1200"
          y2="16"
          stroke="url(#mughalGold)"
          strokeWidth="1.2"
        />
        <path
          d="M 0 175 C 90 175, 130 132, 210 126 C 275 120, 315 80, 390 88 C 460 64, 535 42, 600 10 C 665 42, 740 64, 810 88 C 885 80, 925 120, 990 126 C 1070 132, 1110 175, 1200 175"
          fill="none"
          stroke="url(#mughalGold)"
          strokeWidth="1.6"
        />
        <path
          d="M 0 183 C 92 183, 134 140, 212 134 C 276 128, 316 89, 392 97 C 462 73, 536 51, 600 20 C 664 51, 738 73, 808 97 C 884 89, 924 128, 988 134 C 1066 140, 1108 183, 1200 183"
          fill="none"
          stroke="url(#mughalGold)"
          strokeWidth="0.75"
          opacity="0.65"
        />
      </svg>

      {/* Delicate Mughal archway filigree at lower flanks */}
      <svg
        className="royal-backdrop__filigree royal-backdrop__filigree--left"
        viewBox="0 0 260 220"
      >
        <path
          d="M 10 218 L 10 112 C 10 74, 42 54, 72 32 C 102 54, 134 74, 134 112 L 134 218"
          fill="none"
          stroke="rgba(223, 192, 116, 0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M 28 218 L 28 122 C 28 92, 50 76, 72 58 C 94 76, 116 92, 116 122 L 116 218"
          fill="none"
          stroke="rgba(223, 192, 116, 0.14)"
          strokeWidth="0.9"
        />
        <path
          d="M 134 218 L 134 132 C 134 102, 160 88, 184 72 C 208 88, 234 102, 234 132 L 234 218"
          fill="none"
          stroke="rgba(223, 192, 116, 0.16)"
          strokeWidth="1"
        />
      </svg>

      <svg
        className="royal-backdrop__filigree royal-backdrop__filigree--right"
        viewBox="0 0 260 220"
      >
        <path
          d="M 10 218 L 10 112 C 10 74, 42 54, 72 32 C 102 54, 134 74, 134 112 L 134 218"
          fill="none"
          stroke="rgba(223, 192, 116, 0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M 28 218 L 28 122 C 28 92, 50 76, 72 58 C 94 76, 116 92, 116 122 L 116 218"
          fill="none"
          stroke="rgba(223, 192, 116, 0.14)"
          strokeWidth="0.9"
        />
        <path
          d="M 134 218 L 134 132 C 134 102, 160 88, 184 72 C 208 88, 234 102, 234 132 L 234 218"
          fill="none"
          stroke="rgba(223, 192, 116, 0.16)"
          strokeWidth="1"
        />
      </svg>

      <div className="royal-backdrop__border-frame" />
    </div>
  );
}
