// ScrollReveal.js — Wraps children and fades them in when scrolled into view
import React, { useEffect, useRef } from 'react';

function ScrollReveal({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    // Fallback: if IntersectionObserver isn't available just show content
    if (!('IntersectionObserver' in window)) return;

    const el = ref.current;
    if (!el) return;

    // Start hidden
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{children}</div>;
}

export default ScrollReveal;
