'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

export type Testimonial = {
  id: string;
  youtubeId: string;
  project: string;
  /** Your own thumbnail, e.g. '/images/testimonial/sky9.jpg' (9:16 recommended) */
  poster?: string;
  name?: string; // e.g. "Rajesh K."
  meta?: string; // e.g. "Owner, 3 BHK"
  quote?: string; // short pull-quote, 3 lines shown
};

export type OriginCollectiveData = {
  eyebrow: string;
  title: string;
  items: readonly Testimonial[];
};

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function OriginCollective({ data }: { data: OriginCollectiveData }) {
  const { eyebrow, title, items } = data;
  const reduce = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft >= max - 4 });
  }, []);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(raf.current);
    };
  }, [measure, items?.length]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = railRef.current;
    const card = el?.querySelector<HTMLElement>('[data-card]');
    if (!el || !card) return;
    el.scrollBy({
      left: dir * (card.offsetWidth + 20) * 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  if (!items?.length) return null;

  const list: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };
  const item: Variants = {
    hidden: reduce ? {} : { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
  };

  return (
    <section
      aria-labelledby="origin-collective-title"
      className="w-full overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      {/* Heading */}
      <header className="px-5 text-center sm:px-8">
        <p className="font-secondary text-[10px] font-medium tracking-[0.24em] text-[#8a777d] uppercase sm:text-[11px]">
          {eyebrow}
        </p>
        <h2
          id="origin-collective-title"
          className="font-primary mx-auto mt-3 max-w-[22ch] text-[21px] leading-[1.2] tracking-[0.3px] text-[#51434a] sm:max-w-none sm:text-[26px] lg:text-[30px]"
        >
          {title}
        </h2>
        <span aria-hidden className="mx-auto mt-5 block h-px w-10 bg-[#b79d78]" />
      </header>

      {/* Rail */}
      <div
        ref={railRef}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Customer video stories, scroll horizontally"
        className="
          mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth
          scroll-px-5 px-5 sm:mt-12 sm:scroll-px-8 sm:px-8 lg:scroll-px-10 lg:px-10
          [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282262]
        "
      >
        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="
            flex w-max min-w-full items-start gap-5 sm:gap-6
            [&>:first-child]:ml-auto [&>:last-child]:mr-auto
          "
        >
          {items.map((t) => (
            <motion.li
              key={t.id}
              variants={item}
              data-card
              className="w-[68vw] max-w-[290px] shrink-0 snap-start sm:w-[240px] lg:w-[265px] xl:w-[285px]"
            >
              <StoryCard
                t={t}
                playing={playingId === t.id}
                onPlay={() => setPlayingId(t.id)}
                onClose={() => setPlayingId(null)}
              />
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* Controls */}
      <div className="mx-auto mt-8 flex max-w-[1200px] items-center gap-6 px-5 sm:px-8 lg:px-10">
        <div className="h-px flex-1 overflow-hidden bg-[#51434a]/15" role="presentation">
          <div
            className="h-full w-full origin-left bg-[#51434a] will-change-transform"
            style={{
              transform: `scaleX(${Math.min(1, Math.max(0.14, progress))})`,
              transition: reduce ? 'none' : 'transform 140ms linear',
            }}
          />
        </div>

        <div className="hidden gap-2 sm:flex">
          <ArrowButton dir={-1} disabled={edge.start} onClick={() => scrollByCard(-1)} />
          <ArrowButton dir={1} disabled={edge.end} onClick={() => scrollByCard(1)} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */

function StoryCard({
  t,
  playing,
  onPlay,
  onClose,
}: {
  t: Testimonial;
  playing: boolean;
  onPlay: () => void;
  onClose: () => void;
}) {
  const [fallback, setFallback] = useState(false);
  const poster = !fallback && t.poster ? t.poster : null;
  const ytPoster = `https://i.ytimg.com/vi/${t.youtubeId}/hqdefault.jpg`;

  return (
    <article className="group">
      {/* Frame */}
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[3px] bg-[#1d1a24] ring-1 ring-black/5">
        {playing ? (
          <>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${t.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={t.project}
              className="absolute inset-0 h-full w-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close video: ${t.project}`}
              className="absolute top-3 right-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play video: ${t.project}`}
            className="absolute inset-0 block h-full w-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            {poster ? (
              <Image
                src={poster}
                alt=""
                fill
                sizes="(max-width: 640px) 68vw, 290px"
                onError={() => setFallback(true)}
                className="object-cover transition-transform duration-[1400ms] ease-out motion-safe:group-hover:scale-[1.035]"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ytPoster}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out motion-safe:group-hover:scale-[1.035]"
              />
            )}

            {/* Quiet tonal wash: keeps photography rich, lifts the play mark */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#14102b]/55 via-transparent to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />

            {/* Play mark: thin ring, glass fill, no solid white disc */}
            <span
              className="
                absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2
                place-items-center rounded-full border border-white/70
                bg-white/10 text-white backdrop-blur-md
                transition-colors duration-500
                group-hover:border-white group-hover:bg-white group-hover:text-[#282262]
                group-active:scale-95 sm:h-[60px] sm:w-[60px]
              "
            >
              <svg viewBox="0 0 24 24" className="ml-[3px] h-[18px] w-[18px]" fill="currentColor">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>

      {/* Caption sits below the frame: calm, editorial */}
      <div className="mt-4">
        {t.quote && (
          <p className="font-primary mb-3 line-clamp-3 text-[13.5px] leading-relaxed text-[#51434a]/85 italic">
            “{t.quote}”
          </p>
        )}
        <div className="flex items-start gap-3">
          <span aria-hidden className="mt-[9px] h-px w-5 shrink-0 bg-[#b79d78]" />
          <div className="min-w-0">
            <h3 className="font-primary text-[15px] leading-snug text-[#51434a] sm:text-base">
              {t.name ?? t.project}
            </h3>
            {(t.name || t.meta) && (
              <p className="font-secondary mt-0.5 text-[12px] leading-snug text-[#8a777d]">
                {t.name ? [t.project, t.meta].filter(Boolean).join(' · ') : t.meta}
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Arrow                                                              */
/* ------------------------------------------------------------------ */

function ArrowButton({
  dir,
  disabled,
  onClick,
}: {
  dir: 1 | -1;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 1 ? 'Next stories' : 'Previous stories'}
      className="
        grid h-10 w-10 place-items-center rounded-full border border-[#51434a]/25
        text-[#51434a] transition-colors duration-300
        hover:border-[#51434a] hover:bg-[#51434a] hover:text-white
        disabled:pointer-events-none disabled:opacity-30
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282262]
      "
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-4 w-4 ${dir === -1 ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}
