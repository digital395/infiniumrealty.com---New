'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './hero/hero';
import Core from './core';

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
      const q = <T extends Element>(sel: string) => wrap.querySelector<T>(sel);
      const qa = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, wrap);

      const core = q<HTMLElement>('.core-reveal');
      const edge = q<HTMLElement>('.core-edge');
      const zoom = q<HTMLElement>('.core-zoom');
      const glow = q<HTMLElement>('.core-glow');
      const frame = q<HTMLElement>('.core-frame');
      const infinity = q<HTMLElement>('.core-infinity');
      const sky = q<HTMLElement>('.core-sky');
      const content = q<HTMLElement>('.core-content');
      const horizon = q<SVGLineElement>('.core-horizon');
      const flT = q<HTMLElement>('.core-fl-t');
      const flR = q<HTMLElement>('.core-fl-r');
      const flB = q<HTMLElement>('.core-fl-b');
      const flL = q<HTMLElement>('.core-fl-l');
      const ticks = qa<HTMLElement>('.core-tick');
      const loops = qa<SVGPathElement>('.core-loop');
      const comets = qa<SVGGElement>('.core-comet-wrap');
      const back = qa<SVGGElement>('.core-back');
      const towers = qa<SVGGElement>('.core-tower');
      const lit = qa<SVGGElement>('.core-lit');
      const chars = qa<HTMLElement>('.core-char');
      const rules = qa<HTMLElement>('.core-rule');
      const mark = qa<SVGSVGElement>('.core-rule-mark');

      if (
        !core || !edge || !zoom || !glow || !frame || !infinity || !sky || !content ||
        !horizon || !flT || !flR || !flB || !flL
      ) {
        return;
      }

      const overflow = () => Math.max(0, inner.offsetHeight - layer.offsetHeight);

      // ---------- CURTAIN: the core rises from the bottom edge, led by a gold line ----------
      const curtain = { p: 100 };
      const applyCurtain = () => {
        const v = `polygon(0 ${curtain.p}%, 100% ${curtain.p}%, 100% 100%, 0 100%)`;
        core.style.setProperty('clip-path', v);
        core.style.setProperty('-webkit-clip-path', v);
        edge.style.top = `${curtain.p}%`;
      };
      applyCurtain();

      // ---------- CENTER LINE REVEAL FOR PROJECTS ----------
      const LINE_H = 2;
      const box = { w: 0, h: LINE_H, r: LINE_H / 2 };
      const applyBox = () => {
        const vw = layer.offsetWidth;
        const vh = layer.offsetHeight;
        const x = Math.max(0, (vw - box.w) / 2);
        const y = Math.max(0, (vh - box.h) / 2);
        layer.style.clipPath = `inset(${y}px ${x}px ${y}px ${x}px round ${box.r}px)`;
      };
      applyBox();

      // ---------- INITIAL STATES ----------
      gsap.set(edge, { opacity: 1 });
      gsap.set(glow, { opacity: 0 });
      gsap.set(flT, { scaleX: 0, transformOrigin: '0% 50%' });
      gsap.set(flR, { scaleY: 0, transformOrigin: '50% 0%' });
      gsap.set(flB, { scaleX: 0, transformOrigin: '100% 50%' });
      gsap.set(flL, { scaleY: 0, transformOrigin: '50% 100%' });
      gsap.set(ticks, { opacity: 0 });
      gsap.set(loops, { strokeDashoffset: 1 });
      gsap.set(infinity, { opacity: 1, scale: 1, transformOrigin: '50% 50%' });
      gsap.set(comets, { opacity: 0 });
      gsap.set(back, { opacity: 0 });
      gsap.set(towers, { scaleY: 0, transformOrigin: '50% 100%' });
      gsap.set(lit, { opacity: 0 });
      gsap.set(horizon, { scaleX: 0, transformOrigin: '50% 50%' });
      gsap.set(chars, { opacity: 0, y: 30, filter: 'blur(10px)' });
      rules.forEach((r, i) =>
        gsap.set(r, { scaleX: 0, transformOrigin: i === 0 ? '100% 50%' : '0% 50%' }),
      );
      gsap.set(mark, { opacity: 0, scale: 0.6, transformOrigin: '50% 50%' });
      gsap.set(zoom, { scale: 1.12, transformOrigin: '50% 50%', force3D: true });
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
          end: '+=7200',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // PHASE 1 — the curtain rises over the hero
      tl.to(curtain, { p: 0, duration: 2.4, ease: 'power2.inOut', onUpdate: applyCurtain }, 0);
      tl.to(edge, { opacity: 0, duration: 0.4, ease: 'power1.out' }, 2.1);
      tl.to(zoom, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0);
      tl.to(heroBox, { scale: 1.06, y: -120, duration: 2.4, ease: 'power1.in' }, 0);
      tl.to(glow, { opacity: 1, duration: 2.2, ease: 'power1.out' }, 0.8);

      // PHASE 2 — frame draws clockwise, the horizon line spreads from the centre
      tl.to(flT, { scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, 1.2);
      tl.to(flR, { scaleY: 1, duration: 0.8, ease: 'power2.inOut' }, 1.9);
      tl.to(flB, { scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, 2.5);
      tl.to(flL, { scaleY: 1, duration: 0.8, ease: 'power2.inOut' }, 3.2);
      tl.to(ticks, { opacity: 1, duration: 0.6, stagger: 0.1 }, 3.4);
      tl.to(horizon, { scaleX: 1, duration: 1.8, ease: 'power2.out' }, 1.4);

      // PHASE 3 — the infinity is engraved outwards from its crossing
      tl.to(
        loops,
        { strokeDashoffset: 0, duration: 2.6, ease: 'power2.inOut', stagger: 0.06 },
        1.0,
      );

      // PHASE 4 — the city is built, then lights up
      tl.to(back, { opacity: 1, duration: 1.8, ease: 'power1.out' }, 1.6);
      tl.to(
        towers,
        {
          scaleY: 1,
          duration: 1.6,
          ease: 'power3.out',
          stagger: { amount: 1.2, from: 'center' },
        },
        1.8,
      );
      tl.to(lit, { opacity: 1, duration: 1.2, stagger: 0.05 }, 3.6);
      tl.to(comets, { opacity: 1, duration: 0.8 }, 4.4);

      // PHASE 5 — the words resolve, then the rule and the small infinity
      const WORD_START = 3.3;
      tl.to(
        chars,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'power3.out',
          stagger: { amount: 1.5, from: 'start' },
        },
        WORD_START,
      );
      tl.to(rules, { scaleX: 1, duration: 1.0, ease: 'power2.out' }, WORD_START + 1.5);
      tl.to(mark, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.6)' }, WORD_START + 1.9);

      // PHASE 6 — HOLD (the light keeps travelling the loop)
      const FADE_START = 6.6;
      const FADE_DURATION = 1.0;

      tl.to(
        content,
        { opacity: 0, y: -24, filter: 'blur(8px)', duration: FADE_DURATION, ease: 'power2.inOut' },
        FADE_START,
      );
      tl.to(
        infinity,
        { opacity: 0, scale: 1.25, duration: FADE_DURATION + 0.3, ease: 'power2.inOut' },
        FADE_START,
      );
      tl.to(sky, { opacity: 0, y: 40, duration: FADE_DURATION, ease: 'power2.inOut' }, FADE_START);
      tl.to(frame, { opacity: 0, duration: FADE_DURATION, ease: 'power2.inOut' }, FADE_START);
      tl.to(glow, { opacity: 0, duration: FADE_DURATION, ease: 'power2.inOut' }, FADE_START);

      // PHASE 7 — projects open from a thin center line
      const LINE_START = FADE_START + FADE_DURATION;

      tl.to(
        box,
        { w: () => layer.offsetWidth, duration: 1.0, ease: 'power2.out', onUpdate: applyBox },
        LINE_START,
      );
      tl.to(
        box,
        { h: () => layer.offsetHeight, r: 0, duration: 1.8, ease: 'power3.inOut', onUpdate: applyBox },
        LINE_START + 1.0,
      );
      tl.to(inner, { scale: 1, duration: 1.8, ease: 'power2.out' }, LINE_START + 1.0);

      // PHASE 8 — scroll through the Projects section
      tl.to(inner, { y: () => -overflow(), duration: 1.6, ease: 'none' }, LINE_START + 2.8);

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
        <Hero 
        slides={[
          {
            type: 'video',
            src: '/videos/hero.mp4',
          },

          // {
          //   type: 'banner',
          //   desktopSrc: '/banners/banner-01-desktop.webp',
          //   mobileSrc: '/banners/banner-01-mobile.webp',
          //   alt: 'Summer collection',
          // },

          // {
          //   type: 'video',
          //   src: '/videos/hero-02.mp4',
          // },

          // {
          //   type: 'banner',
          //   desktopSrc: '/banners/banner-02-desktop.webp',
          //   mobileSrc: '/banners/banner-02-mobile.webp',
          //   alt: 'New collection',
          // },
           {
            type: 'property',

            backgroundImage: '/images/home/hero/bg.webp',
            mobileBackgroundImage: '/images/home/hero/phone-bg.webp',

            buildingImage: '/images/home/hero/altitude.webp',

            eyebrow: "THE SKY ISN'T THE LIMIT",
            title: "T'S THE SETTING",

            configuration: 'PREMIUM',
            bhk: '2, 3, 3.5 & 4 BHK',
            apartmentType: 'APARTMENTS',

            location: 'GANAPATHY',

            rera: 'TN/11/Building/0366/2024',
            reraUrl: 'www.rera.tn.gov.in',
            reraQr: '/images/property/rera-qr.webp',
          },
        ]}
        
        />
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
