import React from 'react';
import { invitationData } from '../../data/invitationData';
import { TornPaperEdge } from '../common/TornPaperEdge';
import './SaveTheDateScene.css';

export function SaveTheDateScene({ refs, onPullAction }) {
  const d = invitationData.saveTheDate;

  return (
    <section
      ref={refs?.saveDateStage}
      className="save-date-stage"
      aria-label="Save The Date"
    >
      {/* Compact deep-maroon band matching reference 70% vertical proportion */}
      <div className="save-date-maroon-slab">
        <TornPaperEdge topColor="#faf6f1" bottomColor="transparent" />

        <div className="save-date-band">
          <div className="save-date-sparkles" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, idx) => (
              <span
                key={idx}
                className="save-date-sparkle"
                style={{
                  left: `${(idx * 23 + 7) % 94}%`,
                  top: `${(idx * 37 + 9) % 88}%`,
                  animationDelay: `${(idx * 0.35) % 3}s`,
                }}
              />
            ))}
          </div>

          <canvas ref={refs?.confettiCanvas} className="save-date-confetti" aria-hidden="true" />

          <div className="save-date-header">
            <p className="save-date-header__eyebrow">{d.eyebrow}</p>
            <h2 className="save-date-header__title">{d.heading}</h2>
            <p className="save-date-header__subtitle">
              {d.subtitle.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i === 0 && <br />}
                </React.Fragment>
              ))}
            </p>
          </div>

          {/* Shutter + Reveal Countdown Window */}
          <div ref={refs?.shutterWindow} className="shutter-window">
            <div className="countdown-card">
              <svg className="countdown-card__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M4 20 L10 8 L16 14 Z" fill="#f0c869" />
                <circle cx="15" cy="5" r="1.5" fill="#ff7d93" />
                <circle cx="20" cy="9" r="1.5" fill="#7be0d3" />
                <circle cx="19" cy="14" r="1.3" fill="#ffd970" />
              </svg>
              <p className="countdown-card__eyebrow">{d.badgeLabel}</p>
              <p className="countdown-card__date">{d.displayDate}</p>
              <span className="countdown-card__ornament" aria-hidden="true">
                ✦
              </span>
            </div>

            <div ref={refs?.shutterDoorLeft} className="shutter-door shutter-door--left">
              <div className="shutter-door__inner-border" />
            </div>
            <div ref={refs?.shutterDoorRight} className="shutter-door shutter-door--right">
              <div className="shutter-door__inner-border" />
            </div>

            <div ref={refs?.shutterPullOverlay} className="shutter-pull-overlay">
              <div className="shutter-slit-track" aria-hidden="true" />
              <button
                ref={refs?.pullSealButton}
                type="button"
                onClick={onPullAction}
                className="pull-seal-btn"
                aria-label="Pull down to reveal the wedding date"
              >
                <span className="pull-seal-btn__ring">
                  <span className="pull-seal-btn__text">{d.sealLabel}</span>
                </span>
              </button>
              <span ref={refs?.pullPromptText} className="shutter-pull-prompt">
                {d.pullPrompt}
              </span>
            </div>
          </div>
        </div>

        <TornPaperEdge topColor="#faf6f1" bottomColor="transparent" flip />
      </div>

      <div className="save-date-cream-apron" aria-hidden="true" />
    </section>
  );
}
