import React from 'react';
import { invitationData } from '../../data/invitationData';
import { GaneshCrest } from '../common/GaneshCrest';
import './FunctionsBookScene.css';

export function FunctionsBookScene({
  refs,
  bookPageIndex,
  onSelectBookPage,
}) {
  const book = invitationData.functionsBook;
  const totalEvents = book.events.length;

  return (
    <section
      ref={refs?.functionsBookStage}
      className="functions-book-stage"
      aria-label="Wedding Functions Interactive Book"
    >
      <div className="functions-book-inner">
        <div className="book-perspective-wrapper">
          {/* Interior Creased Two-Panel Spread Layer */}
          <div ref={refs?.bookInsideSpread} className="book-spread-base">
            <div className="book-spine-shadow" aria-hidden="true" />

            {book.events.map((evt, idx) => (
              <article
                key={evt.id}
                ref={(el) => {
                  if (refs?.eventSpreads) refs.eventSpreads[idx] = el;
                }}
                className="event-spread-page"
                aria-label={`${evt.name} details`}
              >
                {/* TOP PAGE PANEL */}
                <div className="event-spread__top-panel">
                  <p className="event-spread__number">{evt.eventNumber}</p>
                  <div className="event-spread__polaroid">
                    <img
                      src={evt.illustration}
                      alt={`${evt.name} watercolor illustration`}
                      className="event-spread__img"
                      draggable={false}
                    />
                  </div>
                  <p className="event-spread__quote">{evt.quote}</p>
                </div>

                {/* Horizontal Center Fold Crease */}
                <div className="event-spread__fold-crease" aria-hidden="true" />

                {/* BOTTOM PAGE PANEL */}
                <div className="event-spread__bottom-panel">
                  <h3 className="event-spread__title">{evt.name}</h3>
                  <p className="event-spread__date">{evt.fullDate}</p>
                  <span className="event-spread__tiny-dot" aria-hidden="true">
                    ♦
                  </span>

                  <p className="event-spread__meta-line">
                    <svg className="spread-inline-icon" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      <path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                    <span>{evt.time}</span>
                  </p>
                  <p className="event-spread__meta-line">
                    <svg className="spread-inline-icon" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
                      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    <span>{evt.venue}</span>
                  </p>
                  <p className="event-spread__dress">{evt.dressCode}</p>

                  <div className="event-spread__bottom-nav">
                    <button
                      type="button"
                      className="spread-text-btn"
                      onClick={() => onSelectBookPage(0)}
                    >
                      ‹ Close
                    </button>
                    {idx < totalEvents - 1 ? (
                      <button
                        type="button"
                        className="spread-text-btn"
                        onClick={() => onSelectBookPage(idx + 2)}
                      >
                        Next ›
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="spread-text-btn"
                        onClick={() => onSelectBookPage(1)}
                      >
                        First Event ›
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Front Hardcover Booklet Cover (rotates open on left spine in 3D) */}
          <div
            ref={refs?.bookCoverFlap}
            className="book-cover-flap"
            onClick={() => onSelectBookPage(1)}
            role="button"
            tabIndex={0}
            aria-label="Open Wedding Functions Invitation Book"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectBookPage(1);
              }
            }}
          >
            {/* Left hardcover spine groove */}
            <div className="book-cover__spine" aria-hidden="true" />

            {/* Engraved Mughal cusped arch & rose floral reliefs matching cover art */}
            <svg
              className="book-cover__arch"
              viewBox="0 0 300 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 6 112 C 30 88, 52 84, 78 68 C 98 56, 118 46, 134 28 C 142 19, 146 14, 150 6 C 154 14, 158 19, 166 28 C 182 46, 202 56, 222 68 C 248 84, 270 88, 294 112"
                fill="none"
                stroke="rgba(229, 198, 138, 0.78)"
                strokeWidth="1.2"
              />
              <path
                d="M 14 118 C 36 96, 56 92, 82 76 C 102 64, 120 54, 136 36 C 143 28, 147 22, 150 15 C 153 22, 157 28, 164 36 C 180 54, 198 64, 218 76 C 244 92, 264 96, 286 118"
                fill="none"
                stroke="rgba(229, 198, 138, 0.38)"
                strokeWidth="0.7"
              />
              <path
                d="M150 22 L156 32 L150 42 L144 32 Z"
                fill="rgba(229, 198, 138, 0.72)"
              />
            </svg>

            <img
              src="/assets/embossed-floral-spray.png"
              alt=""
              aria-hidden="true"
              className="book-cover__rose book-cover__rose--tl"
              draggable={false}
            />
            <img
              src="/assets/embossed-floral-spray.png"
              alt=""
              aria-hidden="true"
              className="book-cover__rose book-cover__rose--bl"
              draggable={false}
            />
            <img
              src="/assets/embossed-floral-spray.png"
              alt=""
              aria-hidden="true"
              className="book-cover__rose book-cover__rose--br"
              draggable={false}
            />

            {/* Faint Rajasthani chhatri pavilion linework along footer */}
            <svg
              className="book-cover__palace"
              viewBox="0 0 300 72"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g
                fill="none"
                stroke="rgba(244, 198, 166, 0.16)"
                strokeWidth="1"
              >
                <path d="M22 70 L22 38 Q36 24 50 38 L50 70 M60 70 L60 44 Q74 30 88 44 L88 70" />
                <path d="M126 70 L126 34 Q150 10 174 34 L174 70" />
                <path d="M142 32 L150 18 L158 32" />
                <path d="M212 70 L212 44 Q226 30 240 44 L240 70 M250 70 L250 38 Q264 24 278 38 L278 70" />
              </g>
            </svg>

            <div className="book-cover__content">
              <GaneshCrest className="book-cover__crest" size={28} />
              <h2 className="book-cover__title">{book.title}</h2>
              <div className="book-cover__divider" aria-hidden="true">
                ✦
              </div>
              <p className="book-cover__subtitle">{book.subtitle}</p>

              <ul className="book-cover__list">
                {book.events.map((evt) => (
                  <li key={evt.id} className="book-cover__list-item">
                    <span>{evt.name}</span>
                    <span className="book-cover__dots" aria-hidden="true" />
                    <span>{evt.shortDate}</span>
                  </li>
                ))}
              </ul>

              <span className="book-cover__cta">✧ {book.tapPrompt}</span>
            </div>
          </div>
        </div>

        {/* External Pagination Controls beneath Book (< 00 / 03 >) */}
        <div className="book-external-nav">
          <button
            type="button"
            className="book-circle-btn"
            onClick={() => onSelectBookPage(Math.max(0, bookPageIndex - 1))}
            disabled={bookPageIndex <= 0}
            aria-label="Previous function page"
          >
            ‹
          </button>
          <span className="book-page-counter">
            {String(bookPageIndex).padStart(2, '0')} /{' '}
            {String(totalEvents).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="book-circle-btn"
            onClick={() => onSelectBookPage(Math.min(totalEvents, bookPageIndex + 1))}
            disabled={bookPageIndex >= totalEvents}
            aria-label="Next function page"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
