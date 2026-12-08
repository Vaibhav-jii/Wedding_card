import React from 'react';

/**
 * Irregular handmade deckle torn-paper divider between cream stationery scenes
 * and the deep burgundy Save The Date section (matching 19s & 23.5s reference).
 */
export function TornPaperEdge({ topColor = '#faf6f1', bottomColor = 'transparent', flip = false }) {
  const jaggedPath =
    'M0,0 L430,0 L430,10 ' +
    'L426,12 L422,9 L417,15 L412,12 L408,16 L402,11 L397,15 L393,18 ' +
    'L387,12 L383,16 L378,10 L372,15 L368,19 L361,13 L356,17 L351,11 ' +
    'L344,18 L339,14 L334,19 L327,12 L322,16 L316,13 L310,20 L304,13 ' +
    'L298,17 L292,10 L285,17 L279,14 L273,19 L266,12 L260,16 L254,11 ' +
    'L247,19 L241,14 L235,18 L229,13 L222,20 L215,15 L209,18 L202,11 ' +
    'L195,18 L189,14 L183,20 L176,12 L170,17 L164,13 L157,19 L151,14 ' +
    'L145,18 L138,11 L131,17 L125,14 L119,19 L112,12 L106,16 L100,11 ' +
    'L93,18 L86,14 L80,17 L74,11 L67,18 L61,13 L54,19 L48,12 L42,16 ' +
    'L35,12 L29,18 L22,13 L16,17 L10,11 L4,16 L0,13 Z';

  const edgeStroke =
    'M0,13 L4,16 L10,11 L16,17 L22,13 L29,18 L35,12 L42,16 L48,12 L54,19 L61,13 L67,18 L74,11 L80,17 L86,14 L93,18 L100,11 L106,16 L112,12 L119,19 L125,14 L131,17 L138,11 L145,18 L151,14 L157,19 L164,13 L170,17 L176,12 L183,20 L189,14 L195,18 L202,11 L209,18 L215,15 L222,20 L229,13 L235,18 L241,14 L247,19 L254,11 L260,16 L266,12 L273,19 L279,14 L285,17 L292,10 L298,17 L304,13 L310,20 L316,13 L322,16 L327,12 L334,19 L339,14 L344,18 L351,11 L356,17 L361,13 L368,19 L372,15 L378,10 L383,16 L387,12 L393,18 L397,15 L402,11 L408,16 L412,12 L417,15 L422,9 L426,12 L430,10';

  return (
    <div
      style={{
        width: '100%',
        lineHeight: 0,
        backgroundColor: bottomColor,
        transform: flip ? 'scaleY(-1)' : undefined,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 430 26"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '20px', display: 'block' }}
      >
        <path d={jaggedPath} fill={topColor} />
        <path d={edgeStroke} fill="none" stroke="rgba(255,255,255,0.52)" strokeWidth="1.3" />
      </svg>
    </div>
  );
}
