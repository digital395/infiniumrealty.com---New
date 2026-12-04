'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const CLOUD_LAYERS = [
  { width: '650px', top: '50%', left: '50%', opacity: 1, z: 15 },
  { width: '520px', top: '15%', left: '15%', opacity: 0.95, z: 12 },
  { width: '550px', top: '20%', left: '85%', opacity: 0.95, z: 12 },
  { width: '500px', top: '85%', left: '15%', opacity: 0.95, z: 12 },
  { width: '550px', top: '85%', left: '85%', opacity: 0.95, z: 12 },
  { width: '430px', top: '5%', left: '45%', opacity: 0.85, z: 9 },
  { width: '450px', top: '40%', left: '5%', opacity: 0.85, z: 10 },
  { width: '420px', top: '45%', left: '95%', opacity: 0.85, z: 10 },
  { width: '450px', top: '95%', left: '45%', opacity: 0.85, z: 10 },
  { width: '300px', top: '25%', left: '30%', opacity: 0.75, z: 5 },
  { width: '280px', top: '35%', left: '75%', opacity: 0.75, z: 5 },
  { width: '300px', top: '65%', left: '20%', opacity: 0.75, z: 5 },
  { width: '280px', top: '70%', left: '85%', opacity: 0.75, z: 5 },
  { width: '350px', top: '5%', left: '100%', opacity: 0.6, z: 3 },
  { width: '350px', top: '50%', left: '0%', opacity: 0.6, z: 3 },
  { width: '350px', top: '100%', left: '100%', opacity: 0.6, z: 3 },
];

export { CLOUD_LAYERS };

export default function Core() {
  const sectionRef = useRef<HTMLElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const zoom = zoomRef.current;
    const content = contentRef.current;
    if (!section || !zoom || !content) return;

    const ctx = gsap.context(() => {
      const clouds = gsap.utils.toArray<HTMLImageElement>('.white-cloud');
      const hero = document.querySelector<HTMLElement>('#hero');

      gsap.set(clouds, {
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        opacity: (index) => CLOUD_LAYERS[index].opacity,
        transformOrigin: 'center center',
        force3D: true,
      });

     gsap.set(content, {
  opacity: 0,
  scale: 0.85,
  y: 30,
  filter: 'blur(12px)',
});

      // ENTRY: Core zooms in from hero while it scrolls into view
      gsap.fromTo(
        zoom,
        { scale: 1.45, transformOrigin: 'center center', force3D: true },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      // HERO: pushes slightly forward/out as Core arrives
      if (hero) {
        gsap.fromTo(
          hero,
          { scale: 1, transformOrigin: 'center bottom' },
          {
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      // PINNED CLOUD REVEAL
      // PINNED CLOUD REVEAL
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=900',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1. CLOUDS DISAPPEAR COMPLETELY
      tl.to(
        clouds,
        {
          scale: (index) => (index === 0 ? 0.15 : index < 5 ? 0.2 : 0.1),
          opacity: 0,
          duration: 2,
          ease: 'power2.inOut',
          stagger: {
            amount: 0.15,
            from: 'center',
          },
        },
        0,
      );

      // 2. ONLY AFTER CLOUDS ARE GONE → BACKGROUND BECOMES WHITE
      tl.to(
        section,
        {
          backgroundColor: '#ffffff',
          duration: 0.8,
          ease: 'power2.inOut',
        },
        2.15,
      );

      // 3. ONLY AFTER WHITE BACKGROUND → SHOW CONTENT
      tl.to(
        content,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power3.out',
        },
        3,
      );

      // 4. Small finishing movement
      tl.to(
        content,
        {
          y: -10,
          duration: 0.5,
          ease: 'power1.out',
        },
        4.2,
      );

      tl.to(
        clouds,
        {
          scale: (index) => (index === 0 ? 0.15 : index < 5 ? 0.2 : 0.1),
          opacity: 0,
          duration: 2.5,
          ease: 'power2.inOut',
          stagger: { amount: 0.2, from: 'center' },
        },
        0,
      );

      tl.to(
        section,
        {
          backgroundColor: '#ffffff',
          duration: 1.2,
          ease: 'power2.inOut',
        },
        1.8,
      );

      tl.to(
        content,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.4,
          ease: 'power3.out',
        },
        1.1,
      );

      tl.to(content, { y: -10, duration: 0.5, ease: 'power1.out' }, 2.6);

      tl.to(
        clouds,
        {
          scale: (index) => (index === 0 ? 0.15 : index < 5 ? 0.2 : 0.1),
          opacity: 0,
          duration: 2.5,
          ease: 'power2.inOut',
          stagger: { amount: 0.2, from: 'center' },
        },
        0,
      );
      tl.to(
        section,
        {
          backgroundColor: '#ffffff',
          duration: 1.2,
          ease: 'power2.inOut',
        },
        1.8,
      );

      tl.to(
        content,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.4,
          ease: 'power3.out',
        },
        1.1,
      );

      tl.to(content, { y: -10, duration: 0.5, ease: 'power1.out' }, 2.6);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="core-reveal absolute inset-0 z-20 overflow-hidden bg-[#328EE1]"
      style={{
        WebkitMaskImage: 'radial-gradient(circle at 50% 30%, #000 0px, transparent 0px)',
        maskImage: 'radial-gradient(circle at 50% 30%, #000 0px, transparent 0px)',
      }}
    >
      <div className="core-zoom relative flex h-full w-full items-center justify-center will-change-transform">
        {/* <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/core.png')" }}
        /> */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#f5eee9]/20" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {CLOUD_LAYERS.map((cloud, index) => (
            <img
              key={index}
              src="/images/home/core/cloud.png"
              alt=""
              draggable={false}
              className="white-cloud absolute max-w-none object-contain select-none"
              style={{
                width: `clamp(200px, ${parseInt(cloud.width) / 14}vw, ${cloud.width})`,
                top: cloud.top,
                left: cloud.left,
                zIndex: cloud.z,
                filter: 'grayscale(1) brightness(1.12)',
                willChange: 'transform, opacity',
              }}
            />
          ))}
        </div>

        <div className="core-content relative z-30 mx-auto w-full max-w-[1050px] px-5 text-center">
          <h2 className="text-brand-navy font-secondary text-[29px] leading-[1.2] font-normal tracking-[-0.8px] sm:text-[39px] sm:leading-[1.15] md:text-[45px] lg:text-[52px]">
            <span className="block overflow-hidden pb-[0.12em]">
              <span className="core-line block">The Possibilities Are Infinite.</span>
            </span>

            <span className="block overflow-hidden pb-[0.12em]">
              <span className="core-line block">
                The Signature Is <span className="text-brand-gold">INFINIUM.</span>
              </span>
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
