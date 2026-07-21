(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observeReveals = () => {
    const targets = document.querySelectorAll('.scroll-reveal');
    if (!targets.length) return;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    targets.forEach((el) => observer.observe(el));
  };

  const spawnRipples = () => {
    if (reducedMotion) return;
    const layer = document.querySelector('.ambient-ripples');
    if (!layer) return;

    const createRipple = (extra = false) => {
      const ripple = document.createElement('span');
      ripple.className = 'ambient-ripple';
      ripple.style.left = `${8 + Math.random() * 84}%`;
      ripple.style.top = `${12 + Math.random() * 72}%`;
      ripple.style.setProperty('--ripple-size', `${extra ? 160 + Math.random() * 120 : 120 + Math.random() * 90}px`);
      ripple.style.animationDuration = `${extra ? 14 + Math.random() * 4 : 18 + Math.random() * 8}s`;
      ripple.style.animationDelay = `${Math.random() * 0.4}s`;
      layer.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 26000);
    };

    for (let i = 0; i < 2; i += 1) {
      createRipple(false);
    }

    window.setInterval(() => createRipple(false), 7000);
    window.addEventListener('pageshow', () => createRipple(true), { passive: true });
  };

  document.addEventListener('DOMContentLoaded', () => {
    observeReveals();
    spawnRipples();
  });
})();
