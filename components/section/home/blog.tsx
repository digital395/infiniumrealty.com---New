'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { type ReactNode } from 'react';

import { octoberBlogDetails } from '@/data/blogs/octoberBlogDetails';

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Animation Variants                                                  */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease,
    },
  },
};

/* ------------------------------------------------------------------ */
/* Glass Text                                                          */
/* ------------------------------------------------------------------ */

const glassClip: React.CSSProperties = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

function GlassText({
  children,
  duration = 7,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  animateShine?: boolean;
}) {
  return (
    <span className="relative isolate inline-block">
      {/* Main navy glass text */}
      <span
        className="relative inline-block"
        style={{
          color: '#0B1F3A',
          textShadow:
            '0 1px 0 rgba(255,255,255,0.25), 0 8px 24px rgba(11,31,58,0.12)',
        }}
      >
        {children}
      </span>

      {/* Moving gold reflection */}
      {animateShine && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...glassClip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(189,139,85,0.08) 42%, rgba(189,139,85,0.65) 47%, rgba(255,226,170,1) 50%, rgba(189,139,85,0.65) 53%, rgba(189,139,85,0.08) 58%, transparent 63%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{
            backgroundPosition: '120% 50%',
          }}
          animate={{
            backgroundPosition: ['120% 50%', '-120% 50%'],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Blog Section                                                        */
/* ------------------------------------------------------------------ */

export default function BlogSection() {
  const shouldReduceMotion = useReducedMotion();

  const latestPosts = [...octoberBlogDetails]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime(),
    )
    .slice(0, 3);

  return (
    <section className="relative w-full overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-24">
      {/* ============================================================ */}
      {/* Decorative Background                                        */}
      {/* ============================================================ */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-32 h-72 w-72 rounded-full border border-[#c7955d]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -left-20 h-48 w-48 rounded-full border border-[#c7955d]/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-345">
        {/* ========================================================== */}
        {/* Section Heading                                             */}
        {/* ========================================================== */}

        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 28,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            ease: 'easeInOut',
          }}
          className="mb-10 flex flex-col items-center text-center sm:mb-12 lg:mb-16"
        >
          {/* -------------------------------------------------------- */}
          {/* Eyebrow                                                  */}
          {/* -------------------------------------------------------- */}

          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 12,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.5,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.05,
              ease: 'easeInOut',
            }}
            className="mb-5 flex items-center justify-center gap-3 sm:mb-6 sm:gap-4"
          >
            <motion.span
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      scaleX: 0,
                      opacity: 0,
                    }
              }
              whileInView={{
                scaleX: 1,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                ease: 'easeInOut',
              }}
              className="h-px w-8 origin-right bg-[#c7955d] sm:w-12"
            />

            <span className="text-[10px] font-semibold tracking-[0.3em] text-[#a97947] uppercase sm:text-[12px]">
              Our Journal
            </span>

            <motion.span
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      scaleX: 0,
                      opacity: 0,
                    }
              }
              whileInView={{
                scaleX: 1,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                ease: 'easeInOut',
              }}
              className="h-px w-8 origin-left bg-[#c7955d] sm:w-12"
            />
          </motion.div>

          {/* -------------------------------------------------------- */}
          {/* Main Heading                                              */}
          {/* -------------------------------------------------------- */}

          <h2 className="font-primary max-w-[1000px] text-[30px] leading-[1.08] font-normal tracking-[-0.035em] sm:text-[40px] md:text-[48px] lg:text-[58px] xl:text-[64px]">
            {/* First line */}
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 35,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.9,
                  delay: shouldReduceMotion ? 0 : 0.12,
                  ease: 'easeInOut',
                }}
                className="block"
              >
                Stay Informed With Our
              </motion.span>
            </span>

            {/* Second glass line */}
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 38,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.95,
                  delay: shouldReduceMotion ? 0 : 0.22,
                  ease: 'easeInOut',
                }}
                className="block"
              >
                <GlassText duration={7}>
                  Latest Blog Posts
                </GlassText>
              </motion.span>
            </span>
          </h2>

          {/* -------------------------------------------------------- */}
          {/* Gold Accent                                               */}
          {/* -------------------------------------------------------- */}

          <motion.span
            initial={
              shouldReduceMotion
                ? false
                : {
                    scaleX: 0,
                    opacity: 0,
                  }
            }
            whileInView={{
              scaleX: 1,
              opacity: 1,
            }}
            viewport={{
              once: true,
              amount: 0.5,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.9,
              delay: shouldReduceMotion ? 0 : 0.4,
              ease: 'easeInOut',
            }}
            className="mt-5 h-px w-14 origin-center bg-gradient-to-r from-transparent via-[#bd8b55] to-transparent shadow-[0_0_10px_rgba(189,139,85,0.25)] sm:mt-6 sm:w-24"
          />

          {/* -------------------------------------------------------- */}
          {/* Description                                               */}
          {/* -------------------------------------------------------- */}

          <motion.p
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 18,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.5,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.52,
              ease: 'easeInOut',
            }}
            className="mx-auto mt-5 max-w-[620px] text-[14px] leading-[1.9] text-[#81746a] sm:text-[16px]"
          >
            Explore fresh perspectives, inspiring ideas and insights
            from the world of refined living and exceptional
            experiences.
          </motion.p>
        </motion.div>

        {/* ========================================================== */}
        {/* Blog Grid                                                   */}
        {/* ========================================================== */}

        <motion.div
          variants={containerVariants}
          initial={
            shouldReduceMotion
              ? false
              : 'hidden'
          }
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8"
        >
          {latestPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -8,
                    }
              }
              transition={{
                duration: 0.35,
                ease: 'easeInOut',
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#e9ddd1] bg-[#fffdfb] shadow-[0_8px_30px_rgba(65,45,30,0.05)] transition-shadow duration-500 hover:shadow-[0_20px_45px_rgba(65,45,30,0.12)] sm:rounded-3xl"
            >
              <Link
                href={`/blog/${post.slug}`}
                aria-label={`Read ${post.title}`}
                className="flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b55] focus-visible:ring-inset"
              >
                {/* ================================================== */}
                {/* Image                                                */}
                {/* ================================================== */}

                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#e5d9ce] sm:aspect-[1.45/1]">
                  <Image
                    src={post.heroImage}
                    alt={
                      post.heroAlt ||
                      post.title
                    }
                    fill
                    priority={index === 0}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#211811]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                 
                </div>

                {/* ================================================== */}
                {/* Content                                              */}
                {/* ================================================== */}

                <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                  <h3 className="font-serif text-[20px] leading-[1.4] font-medium tracking-[-0.3px] text-[#49382d] transition-colors duration-300 group-hover:text-[#b5824c] sm:text-[21px] lg:text-[23px]">
                    {post.title}
                  </h3>

                  {/* Date + Read More */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#eee5dc] pt-5">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-medium tracking-wide text-[#a39488]">
                        {new Date(
                          post.date,
                        ).toLocaleDateString(
                          'en-IN',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          },
                        )}
                      </span>

                      <span className="mt-1 text-[13px] font-semibold tracking-wide text-[#8a7563] transition-colors duration-300 group-hover:text-[#bd8b55] sm:text-[14px]">
                        Read Article
                      </span>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e9ded3] bg-white text-[#bd8b55] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#bd8b55] group-hover:bg-[#bd8b55] group-hover:text-white">
                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.7}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}