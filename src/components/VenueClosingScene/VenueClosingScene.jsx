import React, { useMemo } from 'react';
import { invitationData } from '../../data/invitationData';
import { generateQrMatrix } from '../../utils/qrMatrix';
import './VenueClosingScene.css';

function VenueQrCode({ value, label }) {
  const { size, pathData } = useMemo(() => {
    const matrix = generateQrMatrix(value);
    const dim = matrix.length;
    const segments = [];
    for (let r = 0; r < dim; r += 1) {
      let c = 0;
      while (c < dim) {
        if (!matrix[r][c]) {
          c += 1;
          continue;
        }
        let end = c + 1;
        while (end < dim && matrix[r][end]) end += 1;
        segments.push(`M${c} ${r}h${end - c}v1h-${end - c}z`);
        c = end;
      }
    }
    return { size: dim, pathData: segments.join('') };
  }, [value]);

  const quiet = 4;
  return (
    <svg
      className="closing-card__qr-svg"
      viewBox={`${-quiet} ${-quiet} ${size + quiet * 2} ${size + quiet * 2}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={label}
    >
      <rect
        x={-quiet}
        y={-quiet}
        width={size + quiet * 2}
        height={size + quiet * 2}
        fill="#ffffff"
      />
      <path d={pathData} fill="#2b0711" />
    </svg>
  );
}

export function VenueClosingScene({ refs }) {
  const v = invitationData.venueClosing;

  return (
    <footer
      ref={refs?.closingSection}
      className="venue-closing-scene"
      aria-label="Venue details and family closing note"
    >
      <img
        src="/assets/lotus-divider.png"
        alt=""
        aria-hidden="true"
        className="closing-lotus-divider"
        draggable={false}
      />

      <div ref={refs?.closingCard} className="closing-card">
        <p className="closing-card__eyebrow">Celebrating With Us At</p>
        <h3 className="closing-card__venue">{v.venueName}</h3>
        <p className="closing-card__address">{v.venueAddress}</p>

        <div className="closing-card__qr-block">
          <div className="closing-card__qr-frame">
            <VenueQrCode
              value={v.mapUrl}
              label={`QR code for ${v.venueName} Google Maps location`}
            />
          </div>
          <p className="closing-card__qr-caption">
            <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">
              <path
                d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="12" cy="10" r="2.2" fill="currentColor" />
            </svg>
            <span>Scan for Venue Map</span>
          </p>
        </div>

        <div className="closing-card__rule" aria-hidden="true" />

        <p className="closing-card__presence">{v.closingNote}</p>
        <p className="closing-card__families">{v.families}</p>
        <p className="closing-card__hashtag">{v.hashtag}</p>
      </div>
    </footer>
  );
}
