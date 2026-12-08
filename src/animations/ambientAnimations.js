import gsap from 'gsap';

/**
 * Subtle ambient drifting rose petals continuously floating across the invitation canvas.
 */
export function initFloatingPetalsAnimation(container) {
  if (!container) return () => {};
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const petals = container.querySelectorAll('.floating-petal');
  if (prefersReduced || !petals.length) return () => {};

  const ctx = gsap.context(() => {
    petals.forEach((petal, idx) => {
      const duration = 8 + (idx % 4) * 2.2;
      const delay = -(idx * 1.4);
      const driftX = (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 3) * 10);

      gsap.fromTo(
        petal,
        {
          y: -40,
          x: 0,
          rotation: idx * 35,
          opacity: 0,
        },
        {
          y: '105vh',
          x: driftX,
          rotation: idx * 35 + (idx % 2 === 0 ? 220 : -220),
          keyframes: [
            { opacity: 0.72, duration: duration * 0.15 },
            { opacity: 0.65, duration: duration * 0.7 },
            { opacity: 0, duration: duration * 0.15 },
          ],
          duration,
          delay,
          ease: 'none',
          repeat: -1,
        }
      );
    });
  }, container);

  return () => ctx.revert();
}

/**
 * Soft pendulum sway for Hero hanging brass lanterns.
 */
export function initLanternSway(lanternLeft, lanternRight) {
  const lanterns = [lanternLeft, lanternRight].filter(Boolean);
  if (!lanterns.length) return () => {};

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return () => {};

  const ctx = gsap.context(() => {
    if (lanternLeft) {
      gsap.fromTo(
        lanternLeft,
        { rotation: -2.4 },
        {
          rotation: 2.4,
          duration: 2.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          transformOrigin: 'top center',
        }
      );
    }
    if (lanternRight) {
      gsap.fromTo(
        lanternRight,
        { rotation: 2.2 },
        {
          rotation: -2.2,
          duration: 3.1,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          transformOrigin: 'top center',
        }
      );
    }
  });

  return () => ctx.revert();
}

/**
 * Canvas particle confetti burst observed when Save The Date shutter splits open (21.6s).
 */
export function triggerConfettiBurst(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const w = rect.width;
  const h = rect.height;
  const originX = w * 0.5;
  const originY = h * 0.58;
  const colors = ['#f3cb6a', '#ff879c', '#74d6c8', '#ffffff', '#ffcf6b', '#d9536f'];

  const particles = Array.from({ length: 78 }, (_, idx) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
    const speed = 3.2 + Math.random() * 6.5;
    return {
      x: originX + (Math.random() - 0.5) * 32,
      y: originY + (Math.random() - 0.5) * 18,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: 4 + (idx % 4) * 1.4,
      color: colors[idx % colors.length],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.28,
      life: 1,
    };
  });

  let rafId = 0;
  const step = () => {
    ctx.clearRect(0, 0, w, h);
    let alive = 0;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life -= 0.01;
      if (p.life > 0) {
        alive += 1;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.5, -p.size * 0.35, p.size, p.size * 0.7);
        ctx.restore();
      }
    }
    if (alive > 0) {
      rafId = window.requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  };

  if (canvas._confettiRaf) {
    window.cancelAnimationFrame(canvas._confettiRaf);
  }
  rafId = window.requestAnimationFrame(step);
  canvas._confettiRaf = rafId;
}
