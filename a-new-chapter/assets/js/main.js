/**
 * A New Chapter — Interactive & Ambient Cinematic Experience
 * Pure Vanilla JavaScript · Mobile-first · Respects prefers-reduced-motion
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Scroll Reveal Observer
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     2. Reading Progress Bar & Active Chapter Dots
     ======================================================================== */
  const progressBar = document.getElementById('progress-bar');
  const chapterDots = document.querySelectorAll('.chapter-nav__dot');
  const sections = document.querySelectorAll('section[id]');

  function updateReadingProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    progressBar.style.width = `${progress}%`;
  }

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateReadingProgress();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  updateReadingProgress();

  // Track active section for chapter navigation & ambient mood
  let isBirthdayInView = false;
  let birthdayCelebrated = false;

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;

          chapterDots.forEach((dot) => {
            dot.classList.toggle('is-active', dot.dataset.section === id);
          });

          isBirthdayInView = id === 'birthday';
          if (isBirthdayInView && !birthdayCelebrated && !prefersReducedMotion) {
            birthdayCelebrated = true;
            triggerGoldenShimmer(22);
          }
        });
      },
      {
        threshold: 0.35,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ========================================================================
     3. Smooth Story Navigation Controls
     ======================================================================== */
  const startBtn = document.getElementById('start-story-btn');
  const midnightSection = document.getElementById('midnight');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  if (startBtn && midnightSection) {
    startBtn.addEventListener('click', () => {
      midnightSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      if (!prefersReducedMotion) {
        triggerGoldenShimmer(12);
      }
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ========================================================================
     4. Birthday Extra Wish Interactive Reveal
     ======================================================================== */
  const extraWishBtn = document.getElementById('extra-wish-btn');
  const extraWishPanel = document.getElementById('extra-wish-panel');

  if (extraWishBtn && extraWishPanel) {
    extraWishBtn.addEventListener('click', () => {
      const isHidden = extraWishPanel.hasAttribute('hidden');

      if (isHidden) {
        extraWishPanel.removeAttribute('hidden');
        extraWishPanel.classList.add('is-visible');
        extraWishBtn.setAttribute('aria-expanded', 'true');
        if (!prefersReducedMotion) {
          triggerGoldenShimmer(26);
        }
      } else {
        extraWishPanel.classList.remove('is-visible');
        extraWishPanel.setAttribute('hidden', '');
        extraWishBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ========================================================================
     5. Subtle Pointer Glow Micro-Interaction on Wish Cards
     ======================================================================== */
  const wishCards = document.querySelectorAll('.wish-card');
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    wishCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }

  /* ========================================================================
     6. Cinematic Starlight & Celebratory Golden Particles Canvas
     ======================================================================== */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let burstParticles = [];
  let animationFrameId = null;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep particle count light for smooth mobile performance
    const targetCount = width < 640 ? 38 : 68;
    stars = Array.from({ length: targetCount }, () => createStar(true));
  }

  function createStar(randomY) {
    const isGold = Math.random() < 0.58;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      radius: Math.random() * 1.45 + 0.35,
      vx: (Math.random() - 0.5) * 0.1,
      vy: -(Math.random() * 0.16 + 0.04),
      alpha: Math.random() * 0.55 + 0.15,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
      isGold,
    };
  }

  function triggerGoldenShimmer(count) {
    if (!ctx || prefersReducedMotion) return;
    const originX = width * 0.5;
    const originY = height * 0.45;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.4 + 0.35;
      burstParticles.push({
        x: originX + (Math.random() - 0.5) * Math.min(width * 0.45, 260),
        y: originY + (Math.random() - 0.5) * 140,
        vx: Math.cos(angle) * speed * 0.65,
        vy: Math.sin(angle) * speed * 0.65 - 0.35,
        radius: Math.random() * 1.9 + 0.7,
        life: 1,
        decay: Math.random() * 0.009 + 0.007,
      });
    }
  }

  function drawFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Ambient starlight & subtle dust
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      if (!prefersReducedMotion) {
        s.x += s.vx;
        s.y += s.vy;
        s.twinklePhase += s.twinkleSpeed;

        if (s.y < -10) {
          stars[i] = createStar(false);
          continue;
        }
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
      }

      const twinkle = 0.65 + 0.35 * Math.sin(s.twinklePhase);
      const currentAlpha = Math.min(1, s.alpha * twinkle * (isBirthdayInView ? 1.25 : 1));

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      if (s.isGold || isBirthdayInView) {
        ctx.fillStyle = `rgba(227, 200, 148, ${currentAlpha.toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(246, 239, 230, ${(currentAlpha * 0.78).toFixed(3)})`;
      }
      ctx.fill();
    }

    // Gentle celebratory golden shimmer particles
    for (let i = burstParticles.length - 1; i >= 0; i -= 1) {
      const p = burstParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.005;
      p.life -= p.decay;

      if (p.life <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(236, 208, 146, ${(p.life * 0.85).toFixed(3)})`;
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }
  }

  if (canvas && ctx) {
    resizeCanvas();
    drawFrame();

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeCanvas();
        if (prefersReducedMotion) {
          drawFrame();
        }
      }, 180);
    });

    // Pause canvas animation when tab is hidden to save battery on mobile
    document.addEventListener('visibilitychange', () => {
      if (prefersReducedMotion) return;
      if (document.hidden && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && !animationFrameId) {
        drawFrame();
      }
    });
  }
})();
