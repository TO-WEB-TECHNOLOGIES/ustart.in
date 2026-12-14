'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Thin progress line pinned to the top of the viewport while reading a post.
 * Tracks scroll 1:1 (continuous feedback, no easing lag) through the element
 * matching `targetSelector`. Only transform is animated, once per frame.
 */
export const ReadingProgress: React.FC<{ targetSelector: string }> = ({ targetSelector }) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = document.querySelector<HTMLElement>(targetSelector);
    if (!bar || !target) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1;
      bar.style.transform = `scaleX(${progress})`;
      bar.parentElement?.classList.toggle('is-active', rect.top < 0 && progress < 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetSelector]);

  return (
    <div className="reading-progress" aria-hidden="true">
      <div ref={barRef} className="reading-progress-bar" />
    </div>
  );
};
