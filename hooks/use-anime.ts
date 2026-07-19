'use client';

import { useEffect, useRef } from 'react';
import { animate, stagger, cubicBezier } from '@/lib/anime-compat';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface ScrollRevealOptions {
  translateY?: number;
  translateX?: number;
  opacity?: number;
  scale?: number;
  rotate?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  once?: boolean;
  threshold?: number;
}

const EASE = cubicBezier(0.22, 1, 0.36, 1);

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);
  const {
    translateY = 40,
    translateX = 0,
    opacity = 0,
    scale = 1,
    rotate = 0,
    duration = 800,
    delay = 0,
    stagger: staggerVal = 80,
    once = true,
    threshold = 0.15,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = el.hasAttribute('data-reveal-group')
      ? Array.from(el.children)
      : el;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(targets, {
              translateY: [translateY, 0],
              translateX: [translateX, 0],
              opacity: [opacity, 1],
              scale: [scale, 1],
              rotate: [rotate, 0],
              duration,
              delay: stagger(staggerVal, { start: delay }),
              ease: EASE,
            });
            if (once) observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [
    translateY,
    translateX,
    opacity,
    scale,
    rotate,
    duration,
    delay,
    staggerVal,
    once,
    threshold,
  ]);

  return ref;
}

interface ParallaxOptions {
  speed?: number;
  direction?: Direction;
}

export function useParallax<T extends HTMLElement = HTMLDivElement>(
  options: ParallaxOptions = {}
) {
  const ref = useRef<T>(null);
  const { speed = 0.3, direction = 'up' } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const offset = rect.top * speed;
        const axis = direction === 'left' || direction === 'right' ? 'translateX' : 'translateY';
        const sign = direction === 'down' || direction === 'right' ? 1 : -1;
        el.style.transform = `${axis}(${sign * offset}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed, direction]);

  return ref;
}
