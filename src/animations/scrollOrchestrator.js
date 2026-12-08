import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLanternSway, triggerConfettiBurst } from './ambientAnimations';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function smoothScrollToProgress(trigger, progress) {
  if (!trigger) return;
  const targetY = Math.round(
    trigger.start + (trigger.end - trigger.start) * Math.max(0, Math.min(1, progress))
  );
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}

/**
 * Orchestrates all GSAP timelines & ScrollTrigger sequences strictly in reference order.
 * Kept modular and cleanly separated from React visual components.
 */
export function initScrollChoreography(refs, callbacks) {
  const handles = {
    openingTrigger: null,
    saveDateTrigger: null,
    bookTrigger: null,
    cleanupLanterns: () => { },
  };

  let lastBookIndex = -1;
  let lastHeroActive = false;
  let prevSaveDateProgress = 0;

  const setHeroState = (active) => {
    if (active !== lastHeroActive) {
      lastHeroActive = active;
      callbacks?.onHeroRevealChange?.(active);
    }
  };

  const setBookState = (idx) => {
    if (idx !== lastBookIndex) {
      lastBookIndex = idx;
      callbacks?.onBookPageChange?.(idx);
    }
  };

  handles.cleanupLanterns = initLanternSway(refs.lanternLeft, refs.lanternRight);

  const mm = gsap.matchMedia();

  mm.add(
    {
      isFullMotion: '(prefers-reduced-motion: no-preference)',
      isReducedMotion: '(prefers-reduced-motion: reduce)',
    },
    (context) => {
      const { isReducedMotion } = context.conditions;

      // ===== REDUCED MOTION MODE =====
      if (isReducedMotion) {
        gsap.set(
          [
            refs.envelopeScene,
            refs.heroTextBlock,
            refs.scrollInnerCopy,
            refs.shutterWindow,
            refs.closingCard,
          ].filter(Boolean),
          { autoAlpha: 1, y: 0, scale: 1, clearProps: 'filter' }
        );
        if (refs.parchmentMask) {
          gsap.set(refs.parchmentMask, { clipPath: 'inset(0% 0% 0% 0%)' });
        }
        if (refs.bottomRoller) gsap.set(refs.bottomRoller, { y: 0 });
        setHeroState(true);
        setBookState(0);
        return;
      }

      // ===== 1. OPENING ENVELOPE -> HERO MANDAP (PINNED, SCRUBBED) =====
      if (refs.openingStage && refs.envelopeScene) {
        const tlOpening = gsap.timeline({
          scrollTrigger: {
            trigger: refs.openingStage,
            start: 'top top',
            end: '+=1050',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setHeroState(self.progress >= 0.65);
            },
          },
        });
        handles.openingTrigger = tlOpening.scrollTrigger;

        const liftDist = () => -Math.round((refs.envelopeScene?.offsetHeight || 715) * 0.5);

        gsap.set(refs.envelopeScene, { autoAlpha: 1 });
        gsap.set(refs.topFlap, { y: 0 });
        if (refs.tapPrompt) {
          gsap.set(refs.tapPrompt, { x: 0, y: 0, xPercent: -50, yPercent: -50, autoAlpha: 1 });
        }
        gsap.set(refs.seal, { x: 0, y: 0, xPercent: -50, yPercent: -50, scale: 1 });
        gsap.set(refs.sunbeams, { x: 0, y: 0, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.65, rotation: 0 });
        gsap.set(refs.bloom, { x: 0, y: 0, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.35 });
        gsap.set(refs.heroTextBlock, { autoAlpha: 0, y: 14 });

        if (refs.tapPrompt) {
          tlOpening.fromTo(
            refs.tapPrompt,
            { x: 0, y: 0, xPercent: -50, yPercent: -50, autoAlpha: 1 },
            { autoAlpha: 0, duration: 0.16, ease: 'power1.out' },
            0.04
          );
        }

        tlOpening
          .fromTo(
            refs.sunbeams,
            { x: 0, y: 0, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.65, rotation: 0 },
            {
              autoAlpha: 0.96,
              scale: 1.28,
              rotation: 18,
              duration: 0.26,
              ease: 'power2.out',
            },
            0.05
          )
          .to(
            refs.topFlap,
            { y: liftDist, duration: 0.38, ease: 'power2.inOut' },
            0.24
          )
          .fromTo(
            refs.seal,
            { x: 0, y: 0, xPercent: -50, yPercent: -50, scale: 1 },
            { y: liftDist, scale: 0.95, duration: 0.38, ease: 'power2.inOut' },
            0.24
          )
          .fromTo(
            refs.bloom,
            { x: 0, y: 0, xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.35 },
            { autoAlpha: 1, scale: 3.9, duration: 0.34, ease: 'power2.inOut' },
            0.28
          )
          .to(
            refs.envelopeScene,
            { autoAlpha: 0, duration: 0.22, ease: 'power1.inOut' },
            0.56
          )
          .to(
            refs.heroTextBlock,
            { autoAlpha: 1, y: 0, duration: 0.22, ease: 'power2.out' },
            0.77
          );
      }

      // ===== 2. GOLDEN PARCHMENT SCROLL UNROLL (NATURAL DOCUMENT SCROLL) =====
      if (refs.scrollSection && refs.parchmentMask && refs.bottomRoller) {
        const tlScroll = gsap.timeline({
          scrollTrigger: {
            trigger: refs.scrollSection,
            start: 'top 78%',
            end: 'top 14%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        tlScroll
          .fromTo(
            refs.parchmentMask,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.72, ease: 'none' },
            0
          )
          .fromTo(
            refs.bottomRoller,
            {
              y: () => -Math.max(100, (refs.parchmentMask?.offsetHeight || 420) - 8),
            },
            { y: 0, duration: 0.72, ease: 'none' },
            0
          )
          .fromTo(
            refs.scrollInnerCopy,
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.36, ease: 'power2.out' },
            0.62
          );
      }

      // ===== 3. SAVE THE DATE PULL-SEAL SHUTTER & CONFETTI (PINNED COMPACT STAGE) =====
      if (refs.shutterWindow && refs.saveDateStage) {
        gsap.fromTo(
          refs.shutterWindow,
          { autoAlpha: 0.25, scale: 0.94, y: 16 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: refs.saveDateStage,
              start: 'top 85%',
              end: 'top 35%',
              scrub: 0.65,
            },
          }
        );

        const tlSaveDate = gsap.timeline({
          scrollTrigger: {
            trigger: refs.saveDateStage,
            start: 'top top',
            end: '+=640',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (prevSaveDateProgress < 0.4 && self.progress >= 0.4) {
                triggerConfettiBurst(refs.confettiCanvas);
              }
              prevSaveDateProgress = self.progress;
            },
          },
        });
        handles.saveDateTrigger = tlSaveDate.scrollTrigger;

        tlSaveDate
          .fromTo(
            refs.pullSealButton,
            { y: 0 },
            { y: 58, duration: 0.34, ease: 'power2.inOut' },
            0.06
          )
          .fromTo(
            refs.pullPromptText,
            { autoAlpha: 1 },
            { autoAlpha: 0, duration: 0.2, ease: 'power1.out' },
            0.08
          )
          .to(
            refs.shutterPullOverlay,
            { autoAlpha: 0, duration: 0.1, ease: 'power1.in' },
            0.36
          )
          .fromTo(
            refs.shutterDoorLeft,
            { xPercent: 0 },
            { xPercent: -108, duration: 0.48, ease: 'power2.inOut' },
            0.4
          )
          .fromTo(
            refs.shutterDoorRight,
            { xPercent: 0 },
            { xPercent: 108, duration: 0.48, ease: 'power2.inOut' },
            0.4
          );
      }

      // ===== 5. WEDDING FUNCTIONS 3D HARDCOVER BOOK (ENGAGEMENT -> HALDI -> WEDDING) =====
      const spreads = (refs.eventSpreads || []).filter(Boolean);
      if (refs.functionsBookStage && refs.bookCoverFlap && spreads.length) {
        gsap.set(refs.bookCoverFlap, {
          rotationY: 0,
          autoAlpha: 1,
          pointerEvents: 'auto',
          transformOrigin: 'left center',
        });
        spreads.forEach((sp, idx) => {
          gsap.set(sp, {
            autoAlpha: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 12,
          });
        });

        const tlBook = gsap.timeline({
          scrollTrigger: {
            trigger: refs.functionsBookStage,
            start: 'top top',
            end: '+=1480',
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (refs.bookCoverFlap) {
                refs.bookCoverFlap.style.pointerEvents = p > 0.25 ? 'none' : 'auto';
              }
              if (p < 0.2) setBookState(0);
              else if (p < 0.5) setBookState(1);
              else if (p < 0.8) setBookState(2);
              else setBookState(3);
            },
          },
        });
        handles.bookTrigger = tlBook.scrollTrigger;

        tlBook.to(
          refs.bookCoverFlap,
          {
            rotationY: -108,
            autoAlpha: 0,
            duration: 0.28,
            ease: 'power2.inOut',
          },
          0.05
        );

        if (spreads[1]) {
          tlBook
            .to(
              spreads[0],
              { autoAlpha: 0, y: -10, duration: 0.16, ease: 'power1.in' },
              0.42
            )
            .to(
              spreads[1],
              { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out' },
              0.46
            );
        }

        if (spreads[2]) {
          tlBook
            .to(
              spreads[1],
              { autoAlpha: 0, y: -10, duration: 0.16, ease: 'power1.in' },
              0.72
            )
            .to(
              spreads[2],
              { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power2.out' },
              0.76
            );
        }
      }

      // ===== 6. VENUE & FAMILY CLOSING CARD =====
      if (refs.closingCard) {
        gsap.fromTo(
          refs.closingCard,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: refs.closingSection,
              start: 'top 90%',
              end: 'top 64%',
              scrub: 0.7,
            },
          }
        );
      }
    }
  );

  // Refresh trigger offsets once web fonts and images settle
  let alive = true;
  const scheduleRefresh = () => {
    if (!alive) return;
    ScrollTrigger.refresh();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleRefresh);
  }
  const onWindowLoad = () => scheduleRefresh();
  window.addEventListener('load', onWindowLoad);

  const imgs = Array.from(document.querySelectorAll('img'));
  imgs.forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', scheduleRefresh, { once: true });
    }
  });

  window.requestAnimationFrame(scheduleRefresh);

  return {
    cleanup: () => {
      alive = false;
      window.removeEventListener('load', onWindowLoad);
      handles.cleanupLanterns();
      mm.revert();
    },
    scrollToEnvelopeReveal: () => smoothScrollToProgress(handles.openingTrigger, 0.98),
    scrollToSaveDateReveal: () => {
      if (handles.saveDateTrigger) {
        smoothScrollToProgress(handles.saveDateTrigger, 0.95);
      } else {
        triggerConfettiBurst(refs.confettiCanvas);
      }
    },
    scrollToBookPage: (pageIdx) => {
      const marks = [0.0, 0.36, 0.66, 0.96];
      const clamped = Math.max(0, Math.min(marks.length - 1, pageIdx));
      if (handles.bookTrigger) {
        smoothScrollToProgress(handles.bookTrigger, marks[clamped]);
      } else {
        setBookState(clamped);
      }
    },
  };
}
