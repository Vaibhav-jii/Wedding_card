import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sets deterministic initial static transform states for the opening envelope scene.
 * Reveal and scroll-driven timelines will be attached in Phase 3 / Phase 4.
 */
export function initStaticEnvelopeState(refs) {
  if (!refs?.container) return () => {};

  const ctx = gsap.context(() => {
    gsap.set(refs.container, { autoAlpha: 1 });
    if (refs.topFlap) gsap.set(refs.topFlap, { yPercent: 0, rotateX: 0 });
    if (refs.seal) gsap.set(refs.seal, { scale: 1, y: 0, autoAlpha: 1 });
    if (refs.bloom) gsap.set(refs.bloom, { scale: 0.4, autoAlpha: 0 });
  }, refs.container);

  return () => ctx.revert();
}
