'use client';

import { animate, stagger, createTimeline, cubicBezier } from 'animejs';

// Re-export the v4 API with a v3-style default for convenience
export const anime = Object.assign(
  (targets: any, params: any) => animate(targets, params),
  {
    stagger,
    timeline: createTimeline,
    cubicBezier,
  }
);

export { animate, stagger, createTimeline, cubicBezier };
export default anime;
