'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './hero';
import Core, { CLOUD_LAYERS } from './core';
import { HomeData } from '@/data/home';

gsap.registerPlugin(ScrollTrigger);

export default function HeroCoreTransition({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const projectsLayerRef = useRef<HTMLDivElement>(null);
  const projectsInnerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const heroBox = heroRef.current;
    const layer = projectsLayerRef.current;
    const inner = projectsInnerRef.current;
    if (!wrap || !heroBox || !layer || !inner) return;

    const ctx = gsap.context(() => {
      const core = wrap.querySelector<HTMLElement>('.core-reveal');
      const zoom = wrap.querySelector<HTMLElement>('.core-zoom');
      const content = wrap.querySelector<HTMLElement>('.core-content');
      const clouds = gsap.utils.toArray<HTMLElement>('.white-cloud', wrap);
      const lines = gsap.utils.toArray<HTMLElement>('.core-line', wrap);
      if (!core || !zoom || !content) return;

      const cy = () => heroBox.offsetHeight / 2;
      const overflow = () => Math.max(0, inner.offsetHeight - layer.offsetHeight);

      // ---------- SOFT FEATHERED REVEAL FOR CORE (no visible shape) ----------
      const SOFT_END = 2.3; // grows until the whole screen is fully solid
      const soft = { s: 0 };

      // [x offset, y offset (fractions of screen), size multiplier]
      // single glow at the center
      const GLOWS = [[0, 0, 1]];

      const setMask = (value: string) => {
        core.style.setProperty('mask-image', value);
        core.style.setProperty('-webkit-mask-image', value);
      };

      const applySoft = () => {
        const s = soft.s;
        if (s >= SOFT_END - 0.01) {
          setMask('none');
          return;
        }
        const vw = core.offsetWidth;
        const vh = core.offsetHeight;
        const cyp = cy();
        const far = Math.hypot(vw / 2, Math.max(cyp, vh - cyp));
        const R = s * far;

        const layers = GLOWS.map(([dx, dy, mult]) => {
          const x = vw / 2 + dx * vw;
          const y = cyp + dy * vh;
          const r = R * mult;
          return (
            `radial-gradient(circle at ${x}px ${y}px, ` +
            `#000 0px, #000 ${r * 0.35}px, ` +
            `rgba(0,0,0,0.75) ${r * 0.5}px, ` +
            `rgba(0,0,0,0.4) ${r * 0.68}px, ` +
            `rgba(0,0,0,0.15) ${r * 0.85}px, ` +
            `transparent ${r}px)`
          );
        });
        setMask(layers.join(','));
      };
      applySoft();

      // ---------- SQUARE REVEAL FOR PROJECTS ----------
      // ---------- CENTER LINE REVEAL FOR PROJECTS ----------
      const LINE_H = 2; // thickness of the line in px
      const box = { w: 0, h: LINE_H, r: LINE_H / 2 };
      const applyBox = () => {
        const vw = layer.offsetWidth;
        const vh = layer.offsetHeight;
        const x = Math.max(0, (vw - box.w) / 2);
        const y = Math.max(0, (vh - box.h) / 2);
        layer.style.clipPath = `inset(${y}px ${x}px ${y}px ${x}px round ${box.r}px)`;
      };
      applyBox();
      //   const box = { w: 0, h: 0, r: 20 };
      //   const applyBox = () => {
      //     const vw = layer.offsetWidth;
      //     const vh = layer.offsetHeight;
      //     const x = (vw - box.w) / 2;
      //     const y = (vh - box.h) / 2;
      //     layer.style.clipPath = `inset(${y}px ${x}px ${y}px ${x}px round ${box.r}px)`;
      //   };
      //   applyBox();
      const squareSize = () => Math.min(layer.offsetWidth, layer.offsetHeight) * 0.34;

      gsap.set(clouds, {
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        opacity: (i) => CLOUD_LAYERS[i]?.opacity ?? 1,
        force3D: true,
      });
      gsap.set(content, { opacity: 0, scale: 0.75, y: 40, filter: 'blur(15px)' });
      gsap.set(lines, { opacity: 0, y: 35 });
      gsap.set(zoom, { scale: 1.7, transformOrigin: '50% 50%', force3D: true });
      gsap.set(inner, {
        scale: 1.7,
        y: 0,
        transformOrigin: `50% ${window.innerHeight / 2}px`,
        force3D: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: '+=6200',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // PHASE 1: Core fades in from the hero center with a soft, shapeless edge, zooming out
      tl.to(soft, { s: SOFT_END, duration: 2.6, ease: 'power1.inOut', onUpdate: applySoft }, 0);
      tl.to(zoom, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0);
      tl.to(heroBox, { scale: 1.15, duration: 2.6, ease: 'power1.in' }, 0);

      // PHASE 2: the clouds inside Core shrink away
      tl.to(
        clouds,
        {
          scale: (i) => (i === 0 ? 0.15 : i < 5 ? 0.2 : 0.1),
          opacity: 0,
          duration: 2.5,
          ease: 'power2.inOut',
          stagger: { amount: 0.2, from: 'center' },
        },
        2.4,
      );

      // PHASE 3: heading emerges, lines rise in
      tl.to(
        content,
        { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' },
        3.5,
      );
      tl.to(lines, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.2 }, 3.6);
      tl.to(content, { y: -10, duration: 0.5, ease: 'power1.out' }, 5.0);

      // PHASE 4: words slide out
      tl.to(lines, { y: -160, opacity: 0, duration: 0.9, ease: 'power2.in', stagger: 0.15 }, 6.0);

      // PHASE 5a: a thin line draws out from the center, left and right
      tl.to(
        box,
        { w: () => layer.offsetWidth, duration: 1.0, ease: 'power2.out', onUpdate: applyBox },
        7.0,
      );

      // PHASE 5b: the line opens up vertically (top and bottom) to reveal the full screen
      tl.to(
        box,
        {
          h: () => layer.offsetHeight,
          r: 0,
          duration: 1.8,
          ease: 'power3.inOut',
          onUpdate: applyBox,
        },
        8.0,
      );
      tl.to(inner, { scale: 1, duration: 1.8, ease: 'power2.out' }, 8.0);
      // PHASE 6: read through the full Projects section
      tl.to(inner, { y: () => -overflow(), duration: 1.6, ease: 'none' }, 10.0);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative h-[100svh] w-full overflow-hidden bg-white">
      <div
        ref={heroRef}
        className="relative will-change-transform"
        style={{ transformOrigin: '50% 50%' }}
      >
        <Hero />
      </div>

      <Core />

      <div
        ref={projectsLayerRef}
        className="absolute inset-0 z-40 overflow-hidden bg-white"
        style={{ clipPath: 'inset(50% 50% 50% 50%)' }}
      >
        <div ref={projectsInnerRef} className="absolute top-0 left-0 w-full will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
