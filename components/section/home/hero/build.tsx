'use client';

import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import Image, { getImageProps } from 'next/image';
import { useMemo } from 'react';

export type AnimationSlideData = {
  type: 'animation';
  backgroundImage: string;
  mobileBackgroundImage?: string;
  buildingImage: string;
  eyebrow: string;
  title: string;
  configuration: string;
  bhk: string;
  apartmentType: string;
  location: string;
  rera: string;
  reraUrl: string;
  reraQr?: string;
};

type Props = {
  /** Every slide of the hero (non-animation slides are simply skipped). */
  slides: ReadonlyArray<{ type: string } | AnimationSlideData>;
  /** Index of the slide currently shown. */
  active: number;
  /** Duration of one slide in ms – drives the slow building zoom. Default 6500. */
  slideMs?: number;
  /** Mobile background fallback. */
  defaultMobileBg?: string;
  /** Set false if mobile-bg already contains a building. */
  showBuildingOnMobile?: boolean;
};

/**
 * Everything the animation slides need – backgrounds, buildings (all mounted up-front),
 * animated copy (desktop + mobile) and RERA – in ONE component.
 *
 * Must be rendered inside the hero stage (`relative` + `[container-type:inline-size]`),
 * exactly where the three blocks used to live:
 *
 *   <AnimationSlides slides={slides} active={active} />
 */
export default function AnimationSlides({
  slides,
  active,
  slideMs = 6500,
  defaultMobileBg = '/images/banner/mobile-bg.webp',
  showBuildingOnMobile = true,
}: Props) {
  const reduce = !!useReducedMotion();

  /* ---------------- config / helpers ---------------- */
  const INK = '#182238';
  const ease = [0.22, 1, 0.36, 1] as const;
  // px on the 1520px desktop artboard -> container width units
  const d = (px: number, min = 0) =>
    min ? `max(${min}px, ${(px / 15.2).toFixed(3)}cqw)` : `${(px / 15.2).toFixed(3)}cqw`;
  // px on the 400px mobile artboard -> clamped container width units
  const m = (px: number, min = 0, max = Math.round(px * 1.6)) =>
    `clamp(${min}px, ${(px / 4).toFixed(2)}cqw, ${max}px)`;

  const v = useMemo(() => {
    const t = (duration: number) => ({ duration, ease });
    const variants: Record<'group' | 'rise' | 'reveal' | 'grow' | 'draw', Variants> = {
      group: {
        hidden: { opacity: 1 },
        show: {
          opacity: 1,
          transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: 0.2 },
        },
        exit: { opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } },
      },
      rise: {
        hidden: { opacity: 0, y: reduce ? 0 : 22 },
        show: { opacity: 1, y: 0, transition: t(0.9) },
      },
      reveal: {
        hidden: reduce ? { opacity: 0 } : { y: '105%' },
        show: { opacity: 1, y: 0, transition: t(1) },
      },
      grow: {
        hidden: { opacity: 0, scaleX: reduce ? 1 : 0 },
        show: { opacity: 1, scaleX: 1, transition: t(1.1) },
      },
      draw: {
        hidden: { opacity: 0, pathLength: reduce ? 1 : 0 },
        show: { opacity: 1, pathLength: 1, transition: t(1.5) },
      },
    };
    return variants;
  }, [reduce]);

  /** Art-directed background: one download per device. */
  const renderBg = (desktop: string, mobile: string, priority: boolean) => {
    const common = {
      alt: '',
      fill: true,
      sizes: '100vw',
      priority,
      className: 'object-cover object-center',
      quality: 80,
    };
    const { props: desktopProps } = getImageProps({ ...common, src: desktop });
    const {
      props: { srcSet: mobileSet, ...rest },
    } = getImageProps({ ...common, src: mobile });

    return (
      <picture>
        <source media="(min-width: 768px)" srcSet={desktopProps.srcSet} />
        <source media="(max-width: 767px)" srcSet={mobileSet} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img {...rest} alt="" />
      </picture>
    );
  };

  const isAnim = (s: { type: string }): s is AnimationSlideData => s.type === 'animation';
  const current = slides[active];
  const slide = current && isAnim(current) ? current : null;

  const chipD = 'bg-[#182238] font-medium leading-none whitespace-nowrap text-white uppercase';
  const chipDStyle = { fontSize: d(16, 10), padding: `${d(5, 3)} ${d(9, 6)}` };
  const chipM = 'bg-[#182238] font-medium leading-none text-white uppercase';
  const chipMStyle = { fontSize: m(10.5, 10, 14), padding: `${m(5)} ${m(8)}` };

  return (
    <>
      {/* Backgrounds: the incoming one fades in over the outgoing one (no dip) */}
      {slides.map(
        (s, i) =>
          isAnim(s) && (
            <motion.div
              key={`bg-${i}`}
              initial={false}
              animate={{ opacity: i === active ? 1 : 0 }}
              transition={i === active ? { duration: 0.9 } : { duration: 0, delay: 0.9 }}
              className="absolute inset-0"
            >
              {renderBg(s.backgroundImage, s.mobileBackgroundImage ?? defaultMobileBg, i === 0)}
            </motion.div>
          ),
      )}

      {/* Buildings: all mounted up-front so swaps never wait on a download */}
      <div className="pointer-events-none absolute inset-0 z-[5]">
        {slides.map(
          (s, i) =>
            isAnim(s) && (
              <motion.div
                key={`building-${i}`}
                initial="out"
                animate={i === active ? 'in' : 'out'}
                variants={{
                  out: {
                    opacity: 0,
                    y: reduce ? 0 : 28,
                    transition: { duration: 0.6, ease: 'easeInOut' },
                  },
                  in: { opacity: 1, y: 0, transition: { duration: 1.1, delay: 0.15, ease } },
                }}
                className="absolute inset-0"
              >
                <motion.div
                  animate={{ scale: i === active && !reduce ? 1.035 : 1 }}
                  transition={
                    i === active
                      ? { duration: slideMs / 1000 + 1, ease: 'linear' }
                      : { duration: 0.01, delay: 0.7 }
                  }
                  style={{ transformOrigin: '50% 100%' }}
                  className={`
                    absolute inset-x-0 bottom-0 flex h-[46%] justify-center
                    md:inset-x-auto md:right-[3.5%] md:flex md:h-[94%] md:justify-end
                    ${showBuildingOnMobile ? '' : 'max-md:hidden'}
                  `}
                >
                  <Image
                    src={s.buildingImage}
                    alt=""
                    width={1000}
                    height={1100}
                    priority={i === 0}
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    sizes="(min-width: 768px) 50vw, 90vw"
                    className="h-full w-auto max-w-none object-contain"
                  />
                </motion.div>
              </motion.div>
            ),
        )}
      </div>

      {/* Copy */}
      <AnimatePresence mode="wait">
        {slide && (
          <motion.div
            key={`copy-${active}`}
            variants={v.group}
            initial="hidden"
            animate="show"
            exit="exit"
            className="pointer-events-none absolute inset-0 z-10"
          >
            {/* ---------------- Desktop copy (1520 x 750 artboard) ---------------- */}
            <div
              className="absolute hidden md:block"
              style={{ left: '10.5%', top: '21%', width: '47%' }}
            >
              {/* Decorative I + arc + heading */}
              <div className="relative" style={{ height: d(170) }}>
                <motion.span
                  variants={v.rise}
                  aria-hidden
                  className="absolute font-serif font-light text-white italic"
                  style={{ top: d(-10), left: 0, fontSize: d(165), lineHeight: 0.78 }}
                >
                  I
                </motion.span>

                <svg
                  aria-hidden
                  viewBox="0 0 330 315"
                  fill="none"
                  className="absolute overflow-visible"
                  style={{
                    top: d(3),
                    left: d(50),
                    width: d(330),
                    height: d(315),
                    transform: 'rotate(7deg)',
                  }}
                >
                  <motion.path
                    variants={v.draw}
                    d="M49.7 47.9 A163 155 0 0 1 280.3 267.1"
                    stroke="rgba(255,255,255,0.5)"
                    strokeWidth={4}
                  />
                </svg>

                <div
                  className="absolute z-[2] whitespace-nowrap"
                  style={{ top: d(32), left: d(105) }}
                >
                  <motion.p
                    variants={v.rise}
                    className="font-light"
                    style={{
                      fontSize: d(21, 12),
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                      color: INK,
                    }}
                  >
                    {slide.eyebrow}
                  </motion.p>
                  <span
                    className="block overflow-hidden"
                    style={{ marginTop: d(8), paddingBottom: d(4) }}
                  >
                    <motion.h1
                      variants={v.reveal}
                      className="font-light text-white uppercase"
                      style={{ fontSize: d(44, 22), lineHeight: 0.98, letterSpacing: '-0.04em' }}
                    >
                      {slide.title}
                    </motion.h1>
                  </span>
                </div>
              </div>

              {/* Configuration */}
              <motion.div
                variants={v.rise}
                className="flex flex-wrap items-center"
                style={{ marginTop: d(12), gap: d(7, 4) }}
              >
                {slide.configuration && (
                  <span className={chipD} style={chipDStyle}>
                    {slide.configuration}
                  </span>
                )}
                {slide.bhk && (
                  <span
                    className="font-medium whitespace-nowrap"
                    style={{ fontSize: d(20, 12), lineHeight: 1, color: INK }}
                  >
                    {slide.bhk}
                  </span>
                )}
                {slide.apartmentType && (
                  <span className={chipD} style={chipDStyle}>
                    {slide.apartmentType}
                  </span>
                )}
              </motion.div>

              {/* Location strip */}
              <motion.div
                variants={v.grow}
                className="flex items-center justify-center border-y border-white/50 bg-white/15 backdrop-blur-[2px]"
                style={{
                  marginTop: d(62),
                  height: d(48, 32),
                  minWidth: d(570),
                  width: 'max-content',
                  padding: `0 ${d(24)}`,
                  transformOrigin: 'left',
                }}
              >
                <span
                  className="font-medium whitespace-nowrap uppercase"
                  style={{ fontSize: d(17, 10), letterSpacing: '0.42em', color: INK }}
                >
                  {slide.location}
                </span>
              </motion.div>
            </div>

            {/* ---------------- Mobile copy (400px artboard, fluid) ---------------- */}
            <div
              className="absolute md:hidden"
              style={{ left: '7%', right: '7%', top: '10%' }}
            >
              <div className="flex items-start" style={{ gap: m(8) }}>
                <motion.span
                  variants={v.rise}
                  aria-hidden
                  className="shrink-0 font-serif font-light text-white italic"
                  style={{ fontSize: m(105, 0, 150), lineHeight: 0.7, marginTop: m(6) }}
                >
                  I
                </motion.span>

                <div className="min-w-0" style={{ paddingTop: m(12) }}>
                  <motion.p
                    variants={v.rise}
                    className="font-light"
                    style={{ fontSize: m(13, 11, 20), lineHeight: 1.2, color: INK }}
                  >
                    {slide.eyebrow}
                  </motion.p>
                  <span className="mt-1.5 block overflow-hidden pb-1">
                    <motion.h1
                      variants={v.reveal}
                      className="font-light text-white uppercase"
                      style={{
                        fontSize: m(27, 21, 42),
                        lineHeight: 1.06,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {slide.title}
                    </motion.h1>
                  </span>
                </div>
              </div>

              <motion.div
                variants={v.rise}
                className="flex flex-wrap items-center"
                style={{ marginTop: m(20), gap: m(6) }}
              >
                {slide.configuration && (
                  <span className={chipM} style={chipMStyle}>
                    {slide.configuration}
                  </span>
                )}
                {slide.bhk && (
                  <span
                    className="font-medium"
                    style={{ fontSize: m(13, 11.5, 18), lineHeight: 1.1, color: INK }}
                  >
                    {slide.bhk}
                  </span>
                )}
                {slide.apartmentType && (
                  <span className={chipM} style={chipMStyle}>
                    {slide.apartmentType}
                  </span>
                )}
              </motion.div>

              <motion.div
                variants={v.grow}
                className="border-y border-white/60 bg-white/20 text-center backdrop-blur-[2px]"
                style={{
                  marginTop: m(26),
                  padding: `${m(9)} ${m(8)}`,
                  transformOrigin: 'left',
                }}
              >
                <span
                  className="font-medium text-balance uppercase"
                  style={{ fontSize: m(12, 10.5, 16), letterSpacing: '0.26em', color: INK }}
                >
                  {slide.location}
                </span>
              </motion.div>
            </div>

            {/* ---------------- RERA (renders only when data exists) ---------------- */}
            {slide.rera && (
              <motion.div
                variants={v.rise}
                className="
                  pointer-events-auto absolute right-[5%] bottom-[9%] flex items-center gap-2.5
                  rounded-md bg-white/70 px-2.5 py-1.5 text-[#182238] backdrop-blur-md
                  md:right-auto md:bottom-[3.6cqw] md:left-[25%] md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none
                "
              >
                {slide.reraQr && (
                  <>
                    <Image
                      src={slide.reraQr}
                      alt="RERA QR code"
                      width={42}
                      height={42}
                      className="h-9 w-9 md:h-[42px] md:w-[42px]"
                    />
                    <span aria-hidden className="h-9 w-px bg-[#182238]/40 md:h-[42px]" />
                  </>
                )}
                <div className="text-[9px] leading-[1.35] md:text-[max(9px,0.53cqw)]">
                  <p className="font-semibold">RERA</p>
                  <p>{slide.rera}</p>
                  {slide.reraUrl && <p>{slide.reraUrl}</p>}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
