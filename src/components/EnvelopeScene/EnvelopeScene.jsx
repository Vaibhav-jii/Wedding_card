import React from 'react';
import { invitationData } from '../../data/invitationData';
import { DiamondDivider } from './DiamondDivider';
import { EmbossedFloralRelief } from './EmbossedFloralRelief';
import { GaneshWaxSeal } from './GaneshWaxSeal';
import './envelope.css';

export function EnvelopeScene({ refs, onRevealClick }) {
  const { headingHindi, shlokaLine1, shlokaLine2 } = invitationData.opening;

  return (
    <section
      ref={refs?.envelopeScene}
      className="envelope-scene"
      aria-label="Wedding Invitation Envelope Cover"
    >
      {/* Base paper surface */}
      <div className="envelope-base" aria-hidden="true" />

      {/* Left side envelope wing */}
      <div className="envelope-wing envelope-wing--left" aria-hidden="true">
        <div className="envelope-wing__surface">
          <EmbossedFloralRelief position="mid-left" />
        </div>
      </div>

      {/* Right side envelope wing */}
      <div className="envelope-wing envelope-wing--right" aria-hidden="true">
        <div className="envelope-wing__surface">
          <EmbossedFloralRelief position="mid-right" />
        </div>
      </div>

      {/* Bottom envelope triangular panel */}
      <div className="envelope-bottom-shadow-wrap">
        <div className="envelope-bottom-panel">
          <EmbossedFloralRelief position="bottom-left" />
          <EmbossedFloralRelief position="bottom-right" />

          <div className="envelope-bottom-content">
            <DiamondDivider className="envelope-divider envelope-divider--above-title" />

            <div className="shubh-vivah-lockup" aria-label={headingHindi}>
              <svg
                className="shubh-flourish shubh-flourish--left"
                viewBox="0 0 64 56"
                aria-hidden="true"
              >
                <path
                  d="M 59 10 C 44 10, 29 18, 22 30 C 16 40, 20 49, 28 48 C 35 47, 36 39, 31 36 C 26 33, 21 38, 24 44"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M 22 30 C 12 31, 6 40, 12 48 C 17 54, 28 52, 33 46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  opacity="0.82"
                />
              </svg>

              <h2 className="shubh-vivah-title">{headingHindi}</h2>

              <svg
                className="shubh-flourish shubh-flourish--right"
                viewBox="0 0 64 56"
                aria-hidden="true"
              >
                <path
                  d="M 4 24 C 14 26, 26 30, 34 38 C 40 44, 48 45, 52 39 C 56 33, 50 26, 44 29 C 39 32, 41 39, 46 39"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <circle cx="46.5" cy="37.5" r="1.4" fill="currentColor" opacity="0.85" />
              </svg>
            </div>

            <p className="sanskrit-shloka">
              <span>{shlokaLine1}</span>
              <span>{shlokaLine2}</span>
            </p>

            <DiamondDivider className="envelope-divider envelope-divider--below-shloka" />
          </div>
        </div>
      </div>

      {/* Sunbeam golden rays flared behind the wax seal during reveal (opacity 0 at start) */}
      <div ref={refs?.sunbeams} className="envelope-sunbeams" aria-hidden="true" />

      {/* Top triangular envelope flap (lifts upward on reveal) */}
      <div ref={refs?.topFlap} className="envelope-top-shadow-wrap">
        <div className="envelope-top-flap">
          <EmbossedFloralRelief position="top-left" />
          <EmbossedFloralRelief position="top-right" />
        </div>
      </div>

      {/* Centered crimson Ganesha wax seal pinned over flap apex */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Open wedding invitation"
        onClick={onRevealClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onRevealClick?.();
          }
        }}
      >
        <GaneshWaxSeal innerRef={refs?.seal} />
      </div>

      {/* Center radial reveal white-gold bloom */}
      <div ref={refs?.bloom} className="envelope-reveal-bloom" aria-hidden="true" />

      {/* Subtle tactile cotton paper grain & inner edge vignette */}
      <svg className="envelope-paper-grain" aria-hidden="true">
        <filter id="cottonPaperNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cottonPaperNoise)" />
      </svg>
      <div className="envelope-vignette" aria-hidden="true" />
    </section>
  );
}
