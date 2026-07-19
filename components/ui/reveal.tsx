'use client';

import { useEffect, useRef, type ReactNode, type ElementType } from 'react';
import { animate, stagger as animeStagger } from '@/lib/anime-compat';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  duration?: number;
  translateY?: number;
  stagger?: boolean;
  once?: boolean;
  threshold?: number;
}

export function Reveal({
  children,
  className,
  as: Tag = 'div',
  delay = 0,
  duration = 800,
  translateY = 40,
  stagger = false,
  once = true,
  threshold = 0.15,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = stagger
      ? (Array.from(el.children) as unknown as HTMLElement[])
      : el;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(targets, {
              opacity: [0, 1],
              translateY: [translateY, 0],
              duration,
              delay: stagger ? animeStagger(80, { start: delay }) : delay,
              ease: 'cubicBezier(0.22, 1, 0.36, 1)',
            });
            if (once) observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    // Set initial state
    if (stagger) {
      (targets as HTMLElement[]).forEach((t) => {
        t.style.opacity = '0';
      });
    } else {
      el.style.opacity = '0';
    }

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, duration, translateY, stagger, once, threshold]);

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
