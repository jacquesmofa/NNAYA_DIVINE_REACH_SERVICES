import { useEffect } from 'react';

/**
 * Reveals [data-reveal] elements as they enter the viewport.
 * Re-scans when content changes (for example filtered program cards), so nothing
 * can stay stuck at zero opacity.
 */
export default function useReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const all = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      all.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
        const siblings = [...(el.parentElement?.children || [])].filter((c) => c.hasAttribute('data-reveal'));
        el.style.setProperty('--i', String(Math.max(0, siblings.indexOf(el))));
        io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}