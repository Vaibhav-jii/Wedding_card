import React from 'react';
import { invitationData } from '../../data/invitationData';
import { GaneshCrest } from '../common/GaneshCrest';
import './GoldenScrollScene.css';

function ScrollRoller({ className = '', rollerRef }) {
  return (
    <div ref={rollerRef} className={`scroll-roller ${className}`} aria-hidden="true">
      <div className="scroll-roller__finial scroll-roller__finial--left">
        <span className="scroll-roller__tip" />
        <span className="scroll-roller__collar" />
      </div>
      <div className="scroll-roller__body" />
      <div className="scroll-roller__finial scroll-roller__finial--right">
        <span className="scroll-roller__collar" />
        <span className="scroll-roller__tip" />
      </div>
    </div>
  );
}

export function GoldenScrollScene({ refs }) {
  const s = invitationData.scroll;

  return (
    <section
      ref={refs?.scrollSection}
      className="scroll-scene"
      aria-label="Sacred Family Invitation Scroll"
    >
      <div className="scroll-assembly">
        {/* Top stationary golden roller */}
        <ScrollRoller className="scroll-roller--top" rollerRef={refs?.topRoller} />

        {/* Steady-height container prevents layout shift while clipPath & bottomRoller animate */}
        <div className="scroll-parchment-stage">
          <div ref={refs?.parchmentMask} className="scroll-parchment-mask">
            <div className="scroll-parchment">
              {/* Double golden border & top floral corner flourishes */}
              <div className="scroll-parchment__border-outer" aria-hidden="true" />
              <div className="scroll-parchment__border-inner" aria-hidden="true" />
              <svg
                className="scroll-corner-ornament scroll-corner-ornament--tl"
                viewBox="0 0 60 60"
                aria-hidden="true"
              >
                <path
                  d="M4 54 C4 26, 20 8, 52 6 M8 38 C16 20, 26 14, 42 12 M16 16 Q26 16 22 28 Q14 24 16 16 Z"
                  fill="none"
                  stroke="#c59746"
                  strokeWidth="1.4"
                />
                <circle cx="15" cy="15" r="3" fill="#c94b58" opacity="0.82" />
                <circle cx="24" cy="11" r="2" fill="#d9b15e" />
                <circle cx="11" cy="24" r="2" fill="#d9b15e" />
              </svg>
              <svg
                className="scroll-corner-ornament scroll-corner-ornament--tr"
                viewBox="0 0 60 60"
                aria-hidden="true"
              >
                <path
                  d="M4 54 C4 26, 20 8, 52 6 M8 38 C16 20, 26 14, 42 12 M16 16 Q26 16 22 28 Q14 24 16 16 Z"
                  fill="none"
                  stroke="#c59746"
                  strokeWidth="1.4"
                />
                <circle cx="15" cy="15" r="3" fill="#c94b58" opacity="0.82" />
                <circle cx="24" cy="11" r="2" fill="#d9b15e" />
                <circle cx="11" cy="24" r="2" fill="#d9b15e" />
              </svg>

              {/* Scroll inner blessing text & lotus divider */}
              <div ref={refs?.scrollInnerCopy} className="scroll-inner-copy">
                <GaneshCrest className="scroll-inner-copy__crest" size={30} />

                <p className="scroll-shloka">
                  {s.shlokaLines.map((line, i) => (
                    <span key={i}>{line}</span>
                  ))}
                </p>

                <p className="scroll-blessings-intro">{s.blessingsIntro}</p>
                <p className="scroll-grandparents">
                  {s.grandparents.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      <span
                        className={
                          i === 0
                            ? 'scroll-grandparents__primary'
                            : 'scroll-grandparents__late'
                        }
                      >
                        {line}
                      </span>
                      {i === 0 && <br />}
                    </React.Fragment>
                  ))}
                </p>

                <p className="scroll-request">{s.requestLine}</p>

                <div className="scroll-couple-lockup">
                  <span className="scroll-couple-name">{s.brideDisplay}</span>
                  <p className="scroll-parents scroll-parents--bride">
                    <span className="scroll-relation-inline">{s.brideDaughterOfLabel}</span>{' '}
                    {s.brideParents}
                  </p>
                  <span className="scroll-couple-connector">{s.connector}</span>
                  <span className="scroll-couple-name">{s.groomDisplay}</span>
                  <p className="scroll-parents">
                    <span className="scroll-relation-inline">{s.groomSonOfLabel}</span>{' '}
                    {s.groomParents}
                  </p>
                </div>

                <img
                  src="/assets/lotus-divider.png"
                  alt=""
                  aria-hidden="true"
                  className="scroll-lotus-border"
                  draggable={false}
                />
              </div>
            </div>
          </div>

          {/* Bottom cylindrical roller moves downward from y: -height to y: 0 */}
          <ScrollRoller className="scroll-roller--bottom" rollerRef={refs?.bottomRoller} />
        </div>
      </div>
    </section>
  );
}
