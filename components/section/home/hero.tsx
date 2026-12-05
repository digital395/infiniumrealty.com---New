'use client';

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from 'framer-motion';
import Image, { getImageProps } from 'next/image';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HomeData } from '@/data/home';
import AnimationSlides from './hero/build';

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const SLIDE_MS = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

const d = (px: number, min = 0) =>
  min ? `max(${min}px, ${(px / 15.2).toFixed(3)}cqw)` : `${(px / 15.2).toFixed(3)}cqw`;
const m = (px: number, min = 0, max = Math.round(px * 1.6)) =>
  `clamp(${min}px, ${(px / 4).toFixed(2)}cqw, ${max}px)`;

type VideoSlide = { type: 'video'; desktop: string };
type ImageSlide = { type: 'image'; desktop: string; mobile: string; alt?: string };

type AnimationSlide = {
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

type HeroSlide = VideoSlide | ImageSlide | AnimationSlide;

type HeroSource =
  | { type: 'video'; desktop: string }
  | { type: 'image'; desktop: string; mobile: string; alt?: string }
  | {
      type: 'animation';
      backgroundDesktop: string;
      backgroundMobile?: string;
      building: string;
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

const heroSource: readonly HeroSource[] = HomeData.hero;

const slides: HeroSlide[] = heroSource.map((s): HeroSlide => {
  if (s.type !== 'animation') return s;

  return {
    type: 'animation',
    backgroundImage: s.backgroundDesktop,
    mobileBackgroundImage: s.backgroundMobile,
    buildingImage: s.building,
    eyebrow: s.eyebrow,
    title: s.title,
    configuration: s.configuration,
    bhk: s.bhk,
    apartmentType: s.apartmentType,
    location: s.location,
    rera: s.rera,
    reraUrl: s.reraUrl,
    reraQr: s.reraQr,
  };
});

/* ------------------------------------------------------------------ */
/*  Hooks                                                              */
/* ------------------------------------------------------------------ */

function useIsDesktop() {
  const [value, setValue] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setValue(mq.matches);

    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return value;
}
function useCopyVariants(reduce: boolean) {
  return useMemo(() => {
    const t = (duration: number) => ({ duration, ease });
    const v: Record<'group' | 'rise' | 'reveal' | 'grow' | 'draw', Variants> = {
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
    return v;
  }, [reduce]);
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const reduce = !!useReducedMotion();
  const v = useCopyVariants(reduce);
  const isDesktop = useIsDesktop();

  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);

  // Video slides are completely removed on mobile
  const mobileSlides = useMemo(() => slides.filter((s) => s.type !== 'video'), []);

  const activeSlides = isDesktop ? slides : mobileSlides;
  useEffect(() => {
    setActive(0);
  }, [isDesktop]);

  const count = activeSlides.length;
  const slide = activeSlides[active] ?? activeSlides[0];
  const paused = hovered || !inView;
  const isVideoActive = slide?.type === 'video' && isDesktop === true;

  const next = useCallback(() => {
    setActive((current) => (current + 1) % activeSlides.length);
  }, [activeSlides.length]);

  const prev = useCallback(() => {
    setActive((current) => (current - 1 + activeSlides.length) % activeSlides.length);
  }, [activeSlides.length]);

  const onPanEnd = (_: unknown, info: PanInfo) => {
    const { x, y } = info.offset;

    if (Math.abs(x) < 56 || Math.abs(x) < Math.abs(y) * 1.5) {
      return;
    }

    if (x < 0) {
      next();
    } else {
      prev();
    }
  };

  if (!count) {
    return (
      <section
        id="hero"
        className="h-[min(100svh,860px)] min-h-[600px] w-full bg-white md:aspect-[1520/750] md:h-auto md:min-h-0"
      />
    );
  }
  const media =
    slide.type === 'image' || (slide.type === 'video' && isDesktop === true) ? slide : null;

  return (
    <section
      ref={rootRef}
      id="hero"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative isolate w-full overflow-hidden bg-white"
    >
      <style>{`@keyframes heroProgress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      {/* Slides + swipe (pan) live here only */}
      <motion.div
        onPanEnd={onPanEnd}
        style={{ touchAction: 'pan-y' }}
        className="[container-type:inline-size] relative h-[min(100svh,860px)] min-h-[600px] w-full md:aspect-[1520/750] md:h-auto md:min-h-0"
      >
        <AnimationSlides slides={activeSlides} active={active} />
        <AnimatePresence initial={false} mode="sync">
          {media && (
            <motion.div
              key={`media-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0 z-20"
            >
              {media.type === 'image' ? (
                <ArtImage
                  desktop={media.desktop}
                  mobile={media.mobile}
                  alt={media.alt}
                  priority={active === 0}
                  className="object-cover"
                />
              ) : (
                <video
                  key={`video-${active}`}
                  src={media.desktop}
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={next}
                  className="absolute inset-0 h-full w-full object-fill"
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Controls: SIBLING of the pan div, above everything */}
      {count > 1 && (
        <div className="pointer-events-none absolute inset-0 z-[9999]">
          <Indicators
            count={count}
            active={active}
            paused={paused}
            isVideo={isVideoActive}
            onSelect={setActive}
            onDone={next}
          />
          <div className="pointer-events-auto absolute right-[5.2%] bottom-[2.8vw] hidden items-center gap-2 md:flex">
            <ArrowButton dir={-1} onClick={prev} />
            <ArrowButton dir={1} onClick={next} />
          </div>
        </div>
      )}
    </section>
  );
}

function ArtImage({
  desktop,
  mobile,
  alt = '',
  priority = false,
  className = '',
}: {
  desktop: string;
  mobile: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}) {
  const common = { alt, fill: true, sizes: '100vw', priority, className, quality: 80 };
  const { props: desktopProps } = getImageProps({ ...common, src: desktop });
  const {
    props: { srcSet: mobileSet, ...rest },
  } = getImageProps({ ...common, src: mobile });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopProps.srcSet} />
      <source media="(max-width: 767px)" srcSet={mobileSet} />
      {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
      <img {...rest} alt={alt} />
    </picture>
  );
}

function Indicators({
  count,
  active,
  paused,
  isVideo,
  onSelect,
  onDone,
}: {
  count: number;
  active: number;
  paused: boolean;
  isVideo: boolean;
  onSelect: (i: number) => void;
  onDone: () => void;
}) {
  return (
    <div
      className="pointer-events-auto absolute bottom-1 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1.5 md:bottom-[0.8cqw] md:gap-2"
      onPointerDown={(e) => e.stopPropagation()}
    >
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={isActive}
            className="flex h-8 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span
              className={`relative block h-[3px] overflow-hidden rounded-full bg-white/45 transition-[width] duration-500 ease-out ${
                isActive ? 'w-10 md:w-12' : 'w-4 md:w-5'
              }`}
            >
              {isActive && (
                <span
                  key={`fill-${active}`}
                  className="absolute inset-0 origin-left bg-white"
                  style={
                    isVideo
                      ? undefined
                      : {
                          animation: `heroProgress ${SLIDE_MS}ms linear forwards`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }
                  }
                  onAnimationEnd={isVideo ? undefined : onDone}
                />
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? 'Next slide' : 'Previous slide'}
      className="pointer-events-auto grid h-[max(34px,2.5cqw)] w-[max(34px,2.5cqw)] place-items-center rounded-full bg-white/70 text-[#172238] shadow-md backdrop-blur-md transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-4 w-4 ${dir === -1 ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}
