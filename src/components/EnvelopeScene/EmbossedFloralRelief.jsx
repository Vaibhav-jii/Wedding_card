import React from 'react';

/**
 * Blind-embossed ivory floral corner & side reliefs sculpted onto the envelope flaps.
 * Uses the seamless background-extracted floral relief asset clipped cleanly inside each flap.
 */
export function EmbossedFloralRelief({ position }) {
  return (
    <img
      src="/assets/embossed-floral-spray.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`embossed-relief embossed-relief--${position}`}
    />
  );
}
