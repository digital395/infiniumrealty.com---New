'use client';

import { useEffect, useRef } from 'react';
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  useInView,
  useReducedMotion,
} from 'framer-motion';

const stats = [
  {
    value: 10,
    suffix: '+',
    label: 'Years of Experience',
  },
  {
    value: 85,
    suffix: '+',
    label: 'Our Projects',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Happy Customers',
  },
  {
    value: 1.0,
    suffix: 'M+',
    decimals: 1,
    label: 'Sqft Developed',
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------
   Container animation
-------------------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

/* -------------------------------------------
   Individual stat animation
-------------------------------------------- */

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease,
    },
  },
};

/* -------------------------------------------
   Animated Number
-------------------------------------------- */

function AnimatedNumber({
  value,
  suffix,
  decimals = 0,
  reduceMotion,
}: {
  value: number;
  suffix: string;
  decimals?: number;
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const count = useMotionValue(0);

  const formattedValue = useTransform(count, (latest) => {
    return `${latest.toFixed(decimals)}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, {
      duration: 1.8,
      ease,
    });

    return () => controls.stop();
  }, [isInView, value, decimals, reduceMotion, count]);

  return (
    <motion.span
      ref={ref}
      className="inline-block tabular-nums"
    >
      {formattedValue}
    </motion.span>
  );
}

/* -------------------------------------------
   Stats Section
-------------------------------------------- */

export default function StatsSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/common/footer-bg.jpg')",
      }}
    >
      {/* Subtle Background Enhancement */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.2,
          ease,
        }}
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#061c3b]/30 via-transparent to-[#061c3b]/30"
      />

      {/* Subtle Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Content */}
      <div
        className="
          relative z-10 mx-auto w-full max-w-360
          px-5 py-10
          sm:px-8 sm:py-12
          lg:px-[6%] lg:py-18
        "
      >
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="
            grid grid-cols-2
            gap-y-8
            sm:gap-y-10
            lg:grid-cols-4 lg:gap-y-0
          "
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -5,
                      transition: {
                        duration: 0.3,
                        ease,
                      },
                    }
              }
              className={`
                group relative flex flex-col
                items-center justify-center
                px-2 text-center
                sm:px-4
                lg:px-6

                ${index % 2 === 0 ? 'border-r border-white/20' : ''}

                ${
                  index < 2
                    ? 'border-b border-white/20 pb-7 sm:pb-9 lg:border-b-0 lg:pb-0'
                    : ''
                }

                ${index === 1 ? 'lg:border-r' : ''}
                ${index === 2 ? 'lg:border-r' : ''}
              `}
            >
              {/* Number */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.92,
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
                  amount: 0.5,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease,
                }}
                className="
                  relative font-primary
                  text-[34px] leading-none
                  tracking-[-1px] text-white
                  transition-colors duration-500
                  group-hover:text-[#f1d4a7]

                  sm:text-[42px]
                  md:text-[46px]
                  lg:text-[48px]
                  xl:text-[54px]
                "
              >
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  reduceMotion={shouldReduceMotion}
                />
              </motion.div>

              {/* Decorative Accent */}
              <motion.span
                initial={
                  shouldReduceMotion
                    ? { width: 30, opacity: 1 }
                    : {
                        width: 0,
                        opacity: 0,
                      }
                }
                whileInView={{
                  width: 30,
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.5,
                }}
                transition={{
                  width: {
                    duration: 0.7,
                    delay: shouldReduceMotion
                      ? 0
                      : 0.45 + index * 0.1,
                    ease,
                  },
                  opacity: {
                    duration: 0.3,
                    delay: shouldReduceMotion
                      ? 0
                      : 0.4 + index * 0.1,
                  },
                }}
                className="mt-3 h-px bg-[#d9b783]"
              />

              {/* Label */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 8,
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
                  duration: 0.5,
                  delay: shouldReduceMotion
                    ? 0
                    : 0.55 + index * 0.1,
                  ease,
                }}
                className="
                  mt-2.5 font-primary
                  text-[10px] leading-snug
                  tracking-[0.04em]
                  text-white/85
                  transition-colors duration-300
                  group-hover:text-white

                  sm:mt-3
                  sm:text-[12px]
                  md:text-[13px]
                  lg:text-[14px]
                "
              >
                {stat.label}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
