'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsReveal({ children }: { children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const ctx = gsap.context(() => {
      gsap.set(outer, { clipPath: 'circle(0% at 50% 40%)' });
      gsap.set(inner, { scale: 1.35, transformOrigin: '50% 40%', force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          start: 'top 95%',
          end: 'top 15%',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // Opens from the center, content zooms in -> out
      tl.to(outer, { clipPath: 'circle(120% at 50% 40%)', ease: 'power2.inOut' }, 0);
      tl.to(inner, { scale: 1, ease: 'power2.out' }, 0);
    }, outer);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={outerRef} className="relative w-full overflow-hidden bg-white">
      <div ref={innerRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
