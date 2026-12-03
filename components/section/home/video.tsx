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
    <section className="relative w-full overflow-hidden bg-black">
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
                scale: 0.98,
              }
        }
        whileInView={
          shouldReduceMotion
            ? undefined
            : {
                opacity: 1,
                scale: 1,
              }
        }
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 1,
          ease,
        }}
        className="relative aspect-1520/650 w-full"
      >
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <motion.button
              key="thumbnail"
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label="Play video"
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 1.02,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 1.03,
                    }
              }
              transition={{
                duration: 0.7,
                ease,
              }}
              className="group absolute inset-0 h-full w-full"
            >
              {/* YouTube Thumbnail */}
              <motion.img
                src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                alt="Infinium Realty video thumbnail"
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        scale: 1.04,
                      }
                }
                whileInView={{
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 1.4,
                  ease,
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Dark Overlay */}
              <motion.div
                className="absolute inset-0 bg-black/40"
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0.8,
                      }
                }
                whileInView={{
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 1,
                  ease,
                }}
              />

              {/* Play Button */}
              <motion.span
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.75,
                      }
                }
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
                transition={{
                  delay: 0.35,
                  duration: 0.7,
                  ease,
                }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: 1.1,
                        transition: {
                          duration: 0.3,
                          ease,
                        },
                      }
                }
                whileTap={
                  shouldReduceMotion
                    ? undefined
                    : {
                        scale: 0.94,
                      }
                }
                className="
                  absolute top-1/2 left-1/2
                  flex h-16 w-16
                  -translate-x-1/2
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full
                  border border-white/70
                  bg-white/20
                  text-white
                  shadow-xl
                  backdrop-blur-md
                  transition-colors duration-300
                  group-hover:bg-white
                  group-hover:text-[#49382d]

                  sm:h-20 sm:w-20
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

              {/* Very subtle hover zoom */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                <div className="absolute inset-0 bg-white/[0.02]" />
              </motion.div>
            </motion.button>
          ) : (
            <motion.div
              key="video"
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 1.015,
                    }
              }
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.65,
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
    </section>
  );
}
