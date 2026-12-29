// Motion helpers for the Studio Edition design. They hold no content.
import { useEffect, useState } from 'react';

export const motionAllowed = () =>
  matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window;

// Adds "is-in" to every [data-reveal] element the first time it scrolls into view.
// The hidden starting state only exists while <html> has the "motion" class (set in main.jsx),
// so content is always visible when motion is off or this code cannot run.
export function useReveal(deps) {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion')) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}

// Header state: "scrolled" once the page leaves the top, "hidden" while scrolling down
// (the bar comes back as soon as the visitor scrolls up).
export function useHeaderState(offset = 24) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let last = scrollY;
    const update = () => {
      const y = scrollY;
      const hidden = y > 320 && y > last + 2 ? true : y < last - 2 || y <= 320 ? false : null;
      last = y;
      setState(current => {
        const next = { scrolled: y > offset, hidden: hidden ?? current.hidden };
        return next.scrolled === current.scrolled && next.hidden === current.hidden ? current : next;
      });
    };
    update();
    addEventListener('scroll', update, { passive: true });
    return () => removeEventListener('scroll', update);
  }, [offset]);
  return state;
}

// The id of the section currently in the middle of the screen (for the active navigation link).
export function useActiveSection(ids) {
  const [active, setActive] = useState('');
  const key = ids.join(',');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
    key.split(',').forEach(id => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [key]);
  return active;
}
