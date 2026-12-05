'use client';

import { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';

const VIDEO_ID = 'n-E18wJGFNE';

const ease = [0.22, 1, 0.36, 1] as const;

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const embedUrl =
    `https://www.youtube.com/embed/${VIDEO_ID}` +
    `?autoplay=1` +
    `&mute=0` +
    `&loop=1` +
    `&playlist=${VIDEO_ID}` +
    `&controls=1` +
    `&rel=0` +
    `&playsinline=1`;

  return (
    <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
       {/* Heading */}
<div className="mx-auto mb-8 max-w-[800px] text-center sm:mb-10 lg:mb-12">
  <div className="mb-3 flex items-center justify-center gap-3">
    <span className="h-px w-5 bg-[#bb8753]" />

    <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#bb8753] sm:text-[11px]">
      Discover Infinium
    </span>

    <span className="h-px w-5 bg-[#bb8753]" />
  </div>

  <h2
    className="
      font-primary
      text-[36px]
      font-normal
      leading-[1.08]
      tracking-[-0.025em]
      text-[#27344b]
      sm:text-[44px]
      lg:text-[52px]
    "
  >
    Experience the Infinium Difference
  </h2>

</div>
<motion.img
  src="/images/video-thumbnail.jpg"
  alt="Infinium Realty video thumbnail"
  className="absolute inset-0 h-full w-full object-cover"
/>
        {/* Video */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          whileInView={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: 1,
                  y: 0,
                }
          }
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            ease,
          }}
          className="
            relative
            mx-auto
            aspect-video
            w-full
            max-w-[1280px]
            overflow-hidden
            bg-black
          "
        >
          <AnimatePresence mode="wait">
            {!isPlaying ? (
              <motion.button
                key="thumbnail"
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label="Play video"
                className="group absolute inset-0 h-full w-full"
              >
                <motion.img
                  src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                  alt="Infinium Realty video thumbnail"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/30" />

                <motion.span
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 1.08 }
                  }
                  whileTap={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 0.94 }
                  }
                  className="
                    absolute
                    top-1/2
                    left-1/2
                    flex
                    h-16
                    w-16
                    -translate-x-1/2
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/70
                    bg-white/20
                    text-white
                    backdrop-blur-md
                    transition-colors
                    duration-300
                    group-hover:bg-white
                    group-hover:text-[#49382d]
                    sm:h-20
                    sm:w-20
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-1 h-7 w-7 sm:h-9 sm:w-9"
                    aria-hidden="true"
                  >
                    <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                  </svg>
                </motion.span>
              </motion.button>
            ) : (
              <motion.div
                key="video"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.6,
                  ease,
                }}
                className="absolute inset-0"
              >
                <iframe
                  src={embedUrl}
                  title="Infinium Realty Video"
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}