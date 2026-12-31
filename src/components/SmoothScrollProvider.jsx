"use client";

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

/**
 * Single global Lenis smooth-scroll provider.
 * - Creates at most one Lenis instance across the entire app
 * - Properly cancels requestAnimationFrame on unmount
 * - Respects prefers-reduced-motion: reduce
 * - Preserves accessible native hash navigation
 */
export default function SmoothScrollProvider({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      window.__lenis = null;
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenis;
    let rafId = null;

    function raf(time) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    const handleHashChange = () => {
      if (!window.location.hash) return;
      const target = document.querySelector(window.location.hash);
      if (target) {
        lenis.scrollTo(target, { offset: -90 });
      }
    };

    const handleMotionChange = (event) => {
      if (event.matches) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        rafId = null;
        lenis.destroy();
        window.__lenis = null;
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      mediaQuery.removeEventListener('change', handleMotionChange);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  // Scroll to top or hash target on route transitions
  useEffect(() => {
    const lenis = window.__lenis;
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        const timer = window.setTimeout(() => {
          if (lenis) {
            lenis.scrollTo(target, { offset: -90 });
          } else {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }, 120);
        return () => window.clearTimeout(timer);
      }
      return undefined;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    return undefined;
  }, [pathname]);

  return children;
}
