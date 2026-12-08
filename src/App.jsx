import React, { useEffect, useMemo, useRef, useState } from 'react';
import { initScrollChoreography } from './animations/scrollOrchestrator';
import { RoyalBackdrop } from './components/RoyalBackdrop/RoyalBackdrop';
import { FloatingPetals } from './components/Ambient/FloatingPetals';
import { EnvelopeScene } from './components/EnvelopeScene/EnvelopeScene';
import { HeroScene } from './components/HeroScene/HeroScene';
import { GoldenScrollScene } from './components/GoldenScrollScene/GoldenScrollScene';
import { SaveTheDateScene } from './components/SaveTheDateScene/SaveTheDateScene';
import { FunctionsBookScene } from './components/FunctionsBookScene/FunctionsBookScene';
import { VenueClosingScene } from './components/VenueClosingScene/VenueClosingScene';

export default function App() {
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [bookPageIndex, setBookPageIndex] = useState(0);

  const orchestratorRef = useRef(null);

  // Refs for visual sections passed cleanly to the GSAP orchestrator
  const refs = useRef({
    openingStage: null,
    envelopeScene: null,
    topFlap: null,
    seal: null,
    tapPrompt: null,
    sunbeams: null,
    bloom: null,
    heroScene: null,
    lanternLeft: null,
    lanternRight: null,
    heroTextBlock: null,
    scrollSection: null,
    topRoller: null,
    bottomRoller: null,
    parchmentMask: null,
    scrollInnerCopy: null,
    saveDateStage: null,
    confettiCanvas: null,
    shutterWindow: null,
    shutterDoorLeft: null,
    shutterDoorRight: null,
    shutterPullOverlay: null,
    pullSealButton: null,
    pullPromptText: null,
    functionsBookStage: null,
    bookInsideSpread: null,
    bookCoverFlap: null,
    eventSpreads: [],
    closingSection: null,
    closingCard: null,
  });

  const refSetters = useMemo(() => {
    const keys = [
      'openingStage', 'envelopeScene', 'topFlap', 'seal', 'tapPrompt',
      'sunbeams', 'bloom', 'heroScene', 'lanternLeft', 'lanternRight',
      'heroTextBlock', 'scrollSection', 'topRoller', 'bottomRoller',
      'parchmentMask', 'scrollInnerCopy',
      'saveDateStage', 'confettiCanvas', 'shutterWindow', 'shutterDoorLeft',
      'shutterDoorRight', 'shutterPullOverlay', 'pullSealButton',
      'pullPromptText', 'functionsBookStage', 'bookInsideSpread',
      'bookCoverFlap', 'closingSection', 'closingCard',
    ];
    const map = {};
    keys.forEach((k) => {
      map[k] = (el) => {
        refs.current[k] = el;
      };
    });
    return map;
  }, []);

  useEffect(() => {
    const controller = initScrollChoreography(refs.current, {
      onHeroRevealChange: setHeroRevealed,
      onBookPageChange: setBookPageIndex,
    });
    orchestratorRef.current = controller;

    return () => {
      controller.cleanup();
      orchestratorRef.current = null;
    };
  }, []);

  return (
    <div className="app-shell">
      <RoyalBackdrop />

      <main className="invitation-viewport">
        {/* Continuous ambient floating rose petals once envelope begins opening */}
        <FloatingPetals hidden={!heroRevealed} />

        {/* SCENE 0 + SCENE 1: Interactive Envelope Overlay -> Full-bleed Mandap Hero */}
        <section
          ref={refSetters.openingStage}
          className="opening-stage"
          aria-label="Wedding Invitation Opening"
        >
          <HeroScene refs={refSetters} />
          <EnvelopeScene
            refs={refSetters}
            onRevealClick={() => orchestratorRef.current?.scrollToEnvelopeReveal()}
          />
        </section>

        {/* SCENE 2: Sacred Golden Scroll Unroll */}
        <GoldenScrollScene refs={refSetters} />

        {/* SCENE 3: Save The Date Pull-Seal Shutter + Confetti */}
        <SaveTheDateScene
          refs={refSetters}
          onPullAction={() => orchestratorRef.current?.scrollToSaveDateReveal()}
        />

        {/* SCENE 5: Wedding Functions Interactive 3D Hardcover Book */}
        <FunctionsBookScene
          refs={{
            functionsBookStage: refSetters.functionsBookStage,
            bookInsideSpread: refSetters.bookInsideSpread,
            bookCoverFlap: refSetters.bookCoverFlap,
            eventSpreads: refs.current.eventSpreads,
          }}
          bookPageIndex={bookPageIndex}
          onSelectBookPage={(pageIdx) =>
            orchestratorRef.current?.scrollToBookPage(pageIdx)
          }
        />

        {/* SCENE 6: Venue & Family Closing */}
        <VenueClosingScene refs={refSetters} />
      </main>
    </div>
  );
}
