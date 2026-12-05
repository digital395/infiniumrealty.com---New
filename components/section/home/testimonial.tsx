'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';

export type Testimonial = {
  id: string;
  youtubeId: string;
  project: string;
  poster?: string;
  name?: string;
  meta?: string;
  quote?: string;
};

export type OriginCollectiveData = {
  eyebrow: string;
  title: string;
  items: readonly Testimonial[];
};

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export default function OriginCollective({
  data,
}: {
  data: OriginCollectiveData;
}) {
  const { eyebrow, title, items } = data;

  const reduce = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const active = items[activeIndex];

  const previousIndex =
    (activeIndex - 1 + items.length) % items.length;

  const nextIndex = (activeIndex + 1) % items.length;

  const previous = items[previousIndex];
  const next = items[nextIndex];

  const goTo = (index: number) => {
    if (index === activeIndex) return;

    setPlayingId(null);
    setActiveIndex(index);
  };

  const goNext = () => {
    goTo(nextIndex);
  };

  const goPrevious = () => {
    goTo(previousIndex);
  };

  if (!items?.length) return null;

  const contentVariants: Variants = {
    hidden: reduce
      ? {}
      : {
          opacity: 0,
          y: 25,
        },

    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease,
      },
    },
  };

  return (
    <section
      aria-labelledby="origin-collective-title"
      className="
        relative w-full overflow-hidden
        bg-white
        py-16 sm:py-20 lg:py-28
      "
    >
      {/* Decorative background */}
      {/* <div
        aria-hidden
        className="
          pointer-events-none absolute
          -top-40 -right-40
          h-[500px] w-[500px]
          rounded-full
          bg-[#d8c8b8]/20
          blur-3xl
        "
      /> */}

      {/* <div
        aria-hidden
        className="
          pointer-events-none absolute
          bottom-0 left-[-180px]
          h-[400px] w-[400px]
          rounded-full
          bg-[#d7d0d4]/25
          blur-3xl
        "
      /> */}

      {/* ---------------------------------------------------------------- */}
      {/* Header                                                           */}
      {/* ---------------------------------------------------------------- */}

      <header className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between gap-8">
          <div>
            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={contentVariants}
              className="
                font-secondary
                text-[10px] font-medium
                tracking-[0.28em]
                text-[#8a777d]
                uppercase
                sm:text-[11px]
              "
            >
              {eyebrow}
            </motion.p>

            <motion.h2
              id="origin-collective-title"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={contentVariants}
              className="
                font-primary
                mt-3
                max-w-[760px]
                text-[30px]
                leading-[1.08]
                tracking-[-0.4px]
                text-[#51434a]
                sm:text-[42px]
                lg:text-[54px]
              "
            >
              {title}
            </motion.h2>
          </div>

          {/* Desktop counter */}
          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <span className="h-px w-10 bg-[#b79d78]" />

            <span className="font-secondary text-[11px] tracking-[0.2em] text-[#8a777d]">
              {String(activeIndex + 1).padStart(2, '0')}
              <span className="mx-1 text-[#b79d78]">/</span>
              {String(items.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Main editorial layout                                           */}
      {/* ---------------------------------------------------------------- */}

      <div className="relative z-10 mx-auto mt-12 max-w-[1400px] px-5 sm:mt-16 sm:px-8 lg:mt-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_330px]">
          {/* ============================================================ */}
          {/* Featured story                                                */}
          {/* ============================================================ */}

          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.75,
              ease,
            }}
            className="relative"
          >
            <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_300px]">
              {/* -------------------------------------------------------- */}
              {/* Video                                                     */}
              {/* -------------------------------------------------------- */}

              <div className="relative">
                {/* Huge number */}
                <div
                  aria-hidden
                  className="
                    pointer-events-none absolute
                    -top-8 -left-2
                    z-0
                    select-none
                    font-primary
                    text-[100px]
                    leading-none
                    tracking-[-0.08em]
                    text-[#51434a]/[0.055]
                    sm:-top-12
                    sm:text-[150px]
                    lg:text-[190px]
                  "
                >
                  {String(activeIndex + 1).padStart(2, '0')}
                </div>

                <div
                  className="
                    relative z-10
                    aspect-[16/10]
                    w-full
                    overflow-hidden
                    rounded-[2px]
                    bg-[#211d22]
                    shadow-[0_25px_70px_rgba(50,40,40,0.12)]
                    md:aspect-[16/11]
                  "
                >
                  {playingId === active.id ? (
                    <VideoPlayer
                      t={active}
                      onClose={() => setPlayingId(null)}
                    />
                  ) : (
                    <VideoPoster
                      t={active}
                      onPlay={() => setPlayingId(active.id)}
                    />
                  )}

                  {/* Bottom project label */}
                  <div
                    className="
                      pointer-events-none absolute
                      bottom-0 left-0 right-0
                      z-20
                      flex items-end justify-between
                      gap-6
                      bg-gradient-to-t
                      from-black/60
                      via-black/10
                      to-transparent
                      px-5 pb-5 pt-16
                      sm:px-7 sm:pb-7
                    "
                  >
                    <div>
                      <p className="font-secondary text-[9px] tracking-[0.25em] text-white/60 uppercase">
                        Featured story
                      </p>

                      <p className="font-primary mt-1 text-lg text-white sm:text-xl">
                        {active.project}
                      </p>
                    </div>

                    <span className="hidden font-secondary text-[10px] tracking-[0.2em] text-white/60 sm:block">
                      {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* ------------------------------------------------------ */}
                {/* Floating quote                                           */}
                {/* ------------------------------------------------------ */}

                {active.quote && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.25,
                      duration: reduce ? 0 : 0.7,
                      ease,
                    }}
                    className="
                      relative z-30
                      mx-4
                      -mt-8
                      max-w-[560px]
                      border
                      border-[#e4ddd5]
                      bg-[#faf8f4]
                      px-6 py-5
                      shadow-[0_18px_50px_rgba(50,40,40,0.08)]
                      sm:ml-8
                      sm:-mt-12
                      sm:px-8
                      sm:py-7
                    "
                  >
                    <span
                      aria-hidden
                      className="
                        absolute
                        -top-5
                        left-7
                        font-primary
                        text-[55px]
                        leading-none
                        text-[#b79d78]
                      "
                    >
                      “
                    </span>

                    <p
                      className="
                        font-primary
                        text-[15px]
                        leading-[1.6]
                        text-[#51434a]
                        italic
                        sm:text-[17px]
                      "
                    >
                      {active.quote}
                    </p>

                    <div className="mt-5 flex items-center gap-3">
                      <span className="h-px w-6 bg-[#b79d78]" />

                      <div>
                        <p className="font-primary text-[13px] text-[#51434a]">
                          {active.name ?? active.project}
                        </p>

                        {active.meta && (
                          <p className="font-secondary mt-0.5 text-[10px] tracking-wide text-[#8a777d]">
                            {active.meta}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* -------------------------------------------------------- */}
              {/* Story information                                         */}
              {/* -------------------------------------------------------- */}

              <div className="flex flex-col justify-end pb-1">
                <div className="hidden md:block">
                  <p className="font-secondary text-[9px] tracking-[0.25em] text-[#8a777d] uppercase">
                    A story from
                  </p>

                  <h3 className="font-primary mt-3 text-[25px] leading-[1.12] text-[#51434a] lg:text-[30px]">
                    {active.project}
                  </h3>

                  <div className="mt-5 h-px w-12 bg-[#b79d78]" />

                  {active.name && (
                    <p className="font-primary mt-6 text-[14px] text-[#51434a]">
                      {active.name}
                    </p>
                  )}

                  {active.meta && (
                    <p className="font-secondary mt-1 text-[11px] leading-relaxed text-[#8a777d]">
                      {active.meta}
                    </p>
                  )}
                </div>

                {/* Navigation */}
                <div className="mt-8 md:mt-auto">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-secondary text-[9px] tracking-[0.2em] text-[#8a777d] uppercase">
                      Explore stories
                    </span>

                    <span className="font-secondary text-[10px] text-[#8a777d]">
                      Drag / swipe
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={goPrevious}
                      aria-label="Previous story"
                      className="
                        grid h-11 w-11
                        place-items-center
                        border border-[#51434a]/20
                        bg-transparent
                        text-[#51434a]
                        transition-all duration-300
                        hover:border-[#51434a]
                        hover:bg-[#51434a]
                        hover:text-white
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[#51434a]
                      "
                    >
                      <Arrow direction="left" />
                    </button>

                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next story"
                      className="
                        grid h-11 w-11
                        place-items-center
                        bg-[#51434a]
                        text-white
                        transition-all duration-300
                        hover:bg-[#282262]
                        focus-visible:outline-2
                        focus-visible:outline-offset-2
                        focus-visible:outline-[#282262]
                      "
                    >
                      <Arrow direction="right" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ============================================================ */}
          {/* Story previews                                                */}
          {/* ============================================================ */}

          <div className="hidden flex-col gap-5 lg:flex">
            <StoryPreview
              item={next}
              number={nextIndex}
              active={false}
              onClick={() => goTo(nextIndex)}
            />

            {items.length > 2 && (
              <StoryPreview
                item={items[(nextIndex + 1) % items.length]}
                number={(nextIndex + 1) % items.length}
                active={false}
                onClick={() =>
                  goTo((nextIndex + 1) % items.length)
                }
              />
            )}

            {/* Small editorial note */}
            <div className="mt-auto border-t border-[#51434a]/10 pt-5">
              <p className="max-w-[220px] font-primary text-[13px] leading-relaxed text-[#8a777d]">
                Real homes. Real people. Stories that stay long after
                the project is complete.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Mobile story selector                                            */}
      {/* ---------------------------------------------------------------- */}

      <div className="relative z-10 mt-8 px-5 lg:hidden">
        <div className="flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              className={`
                group
                relative
                h-[90px]
                w-[125px]
                shrink-0
                overflow-hidden
                text-left
                transition-all duration-500
                ${
                  index === activeIndex
                    ? 'ring-1 ring-[#51434a]'
                    : 'opacity-55'
                }
              `}
              aria-label={`View ${item.project}`}
              aria-current={
                index === activeIndex ? 'true' : undefined
              }
            >
              <PreviewImage item={item} />

              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-8">
                <span className="font-secondary text-[9px] tracking-[0.12em] text-white/90">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured poster                                                     */
/* ------------------------------------------------------------------ */

function VideoPoster({
  t,
  onPlay,
}: {
  t: Testimonial;
  onPlay: () => void;
}) {
  const [fallback, setFallback] = useState(false);

  const poster =
    !fallback && t.poster
      ? t.poster
      : `https://i.ytimg.com/vi/${t.youtubeId}/maxresdefault.jpg`;

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play video: ${t.project}`}
      className="
        group
        absolute inset-0
        h-full w-full
        cursor-pointer
        focus-visible:outline-2
        focus-visible:-outline-offset-4
        focus-visible:outline-white
      "
    >
      {t.poster && !fallback ? (
        <Image
          src={poster}
          alt=""
          fill
          priority
          sizes="
            (max-width: 768px) 100vw,
            (max-width: 1280px) 70vw,
            900px
          "
          onError={() => setFallback(true)}
          className="
            object-cover
            transition-transform
            duration-[1800ms]
            ease-out
            group-hover:scale-[1.025]
          "
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={poster}
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          className="
            absolute inset-0
            h-full w-full
            object-cover
            transition-transform
            duration-[1800ms]
            ease-out
            group-hover:scale-[1.025]
          "
        />
      )}

      {/* Cinematic overlay */}
      <div
        aria-hidden
        className="
          absolute inset-0
          bg-gradient-to-t
          from-[#17131a]/75
          via-[#17131a]/5
          to-[#17131a]/10
        "
      />

      {/* Subtle border */}
      <div
        aria-hidden
        className="absolute inset-0 ring-1 ring-inset ring-white/15"
      />

      {/* Play button */}
      <span
        className="
          absolute
          top-1/2 left-1/2
          grid
          h-[68px] w-[68px]
          -translate-x-1/2
          -translate-y-1/2
          place-items-center
          rounded-full
          border
          border-white/70
          bg-white/10
          text-white
          backdrop-blur-md
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:border-white
          group-hover:bg-white
          group-hover:text-[#282262]
          sm:h-[76px]
          sm:w-[76px]
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="ml-[3px] h-5 w-5"
          fill="currentColor"
          aria-hidden
        >
          <path d="M7 4.5v15l12-7.5z" />
        </svg>
      </span>

      {/* Mobile title */}
      {/* <span className="absolute bottom-5 left-5 right-5 text-left md:hidden">
        <span className="font-secondary text-[9px] tracking-[0.22em] text-white/60 uppercase">
          Watch story
        </span>

        <span className="font-primary mt-1 block text-xl text-white">
          {t.project}
        </span>
      </span> */}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* YouTube player                                                      */
/* ------------------------------------------------------------------ */

function VideoPlayer({
  t,
  onClose,
}: {
  t: Testimonial;
  onClose: () => void;
}) {
  return (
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
        className="
          absolute
          top-4 right-4
          z-30
          grid
          h-10 w-10
          place-items-center
          rounded-full
          bg-black/60
          text-white
          backdrop-blur-md
          transition-colors
          hover:bg-black/90
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-white
        "
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Preview                                                             */
/* ------------------------------------------------------------------ */

function StoryPreview({
  item,
  number,
  active,
  onClick,
}: {
  item: Testimonial;
  number: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group
        flex
        w-full
        gap-4
        text-left
        transition-opacity
        duration-500
        ${active ? 'opacity-100' : 'opacity-80 hover:opacity-100'}
      `}
    >
      <div className="relative h-[150px] w-[105px] shrink-0 overflow-hidden bg-[#211d22]">
        <PreviewImage item={item} />

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />

        <span className="absolute top-3 left-3 font-secondary text-[9px] tracking-[0.15em] text-white/80">
          {String(number + 1).padStart(2, '0')}
        </span>

        <span
          className="
            absolute
            right-3 bottom-3
            grid h-7 w-7
            place-items-center
            rounded-full
            border border-white/50
            bg-white/10
            text-white
            backdrop-blur-sm
          "
        >
          <svg
            viewBox="0 0 24 24"
            className="ml-[1px] h-3 w-3"
            fill="currentColor"
            aria-hidden
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>

      <div className="min-w-0 pt-1">
        <p className="font-secondary text-[9px] tracking-[0.2em] text-[#8a777d] uppercase">
          Next story
        </p>

        <h3 className="font-primary mt-2 text-[18px] leading-[1.15] text-[#51434a]">
          {item.project}
        </h3>

        {item.name && (
          <p className="font-secondary mt-2 text-[10px] leading-relaxed text-[#8a777d]">
            {item.name}
          </p>
        )}

        <span
          aria-hidden
          className="
            mt-5
            block
            h-px
            w-6
            bg-[#b79d78]
            transition-all
            duration-500
            group-hover:w-10
          "
        />
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Preview image                                                       */
/* ------------------------------------------------------------------ */

function PreviewImage({ item }: { item: Testimonial }) {
  const [fallback, setFallback] = useState(false);

  const poster =
    !fallback && item.poster
      ? item.poster
      : `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;

  if (item.poster && !fallback) {
    return (
      <Image
        src={poster}
        alt=""
        fill
        sizes="120px"
        onError={() => setFallback(true)}
        className="
          object-cover
          transition-transform
          duration-700
          group-hover:scale-105
        "
      />
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={poster}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className="
        absolute inset-0
        h-full w-full
        object-cover
        transition-transform
        duration-700
        group-hover:scale-105
      "
    />
  );
}

/* ------------------------------------------------------------------ */
/* Arrow                                                               */
/* ------------------------------------------------------------------ */

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${
        direction === 'left' ? 'rotate-180' : ''
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}