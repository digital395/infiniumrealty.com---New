'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

type AboutProps = {
  data: {
    eyebrow: string;
    heading: {
      lineOne: string;
      lineTwo: string;
      lineThree: string;
    };
    intro: string;
    image: string;
    imageAlt: string;
    imageCaption: string;
    content: {
      eyebrow: string;
      heading: {
        lineOne: string;
        lineTwo: string;
        lineThree: string;
      };
      paragraphs: readonly string[];
      closingStatement: {
        lineOne: string;
        lineTwo: string;
      };
    };
    philosophy: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
};

export default function About({ data }: AboutProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-14 sm:px-8 sm:py-18 lg:px-[2.5vw] lg:py-[5vw]">
      <div className="mx-auto w-full max-w-[1600px]">

        {/* =====================================================
            INTRODUCTION
        ====================================================== */}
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
            amount: 0.2,
          }}
          transition={{
            duration: 0.9,
            ease,
          }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#bb8753] sm:w-10" />

            <p className="font-secondary text-[8px] font-medium tracking-[0.18em] text-[#4f5360] uppercase sm:text-[9px] lg:text-[10px]">
              {data.eyebrow}
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="font-primary mt-5 max-w-[950px] text-[42px] leading-[1.02] font-normal tracking-[-1.8px] text-[#172441] sm:mt-6 sm:text-[56px] md:text-[68px] lg:mt-[2vw] lg:text-[4.4vw] xl:text-[70px]">
            {data.heading.lineOne}
            <br />
            {data.heading.lineTwo}
            <br />
            <span className="text-[#bb8753]">
              {data.heading.lineThree}
            </span>
          </h1>

          {/* Intro statement */}
          <p className="font-secondary mt-6 max-w-[650px] text-[11px] leading-[1.75] font-medium text-[#3f4859] sm:mt-7 sm:text-[12px] lg:mt-[2vw] lg:text-[13px]">
            {data.intro}
          </p>
        </motion.div>


        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 sm:mt-16 sm:gap-14 lg:mt-[6vw] lg:grid-cols-[48%_52%] lg:gap-0">

          {/* =================================================
              IMAGE
          ================================================== */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: -35,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1,
              ease,
            }}
            className="relative w-full lg:pr-[5vw]"
          >
            <div className="group relative aspect-[1.05/1] w-full overflow-hidden sm:aspect-[1.15/1] lg:aspect-[1.08/1]">

              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                priority
                sizes="
                  (max-width: 639px) 100vw,
                  (max-width: 1023px) 100vw,
                  48vw
                "
                className="
                  object-cover
                  object-center
                  transition-transform
                  duration-[1400ms]
                  ease-out
                  group-hover:scale-[1.025]
                "
              />

              {/* Image overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172441]/20 via-transparent to-transparent" />

              {/* Premium frame */}
              <div className="pointer-events-none absolute inset-3 border border-white/30 sm:inset-4" />

              {/* Corner accent */}
              <div className="absolute right-0 bottom-0 h-[2px] w-20 bg-[#bb8753] sm:w-28" />
            </div>

            {/* Image caption */}
            <div className="mt-4 flex items-center justify-between pr-0 lg:pr-[5vw]">
              <p className="font-secondary text-[8px] tracking-[0.14em] text-[#4f5360]/70 uppercase sm:text-[9px]">
                {data.imageCaption}
              </p>

              <span className="h-px w-10 bg-[#bb8753]/50 sm:w-16" />
            </div>
          </motion.div>


          {/* =================================================
              CONTENT
          ================================================== */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    x: 35,
                  }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 0.9,
              ease,
            }}
            className="flex flex-col justify-center lg:pl-[3.5vw]"
          >

            {/* Label */}
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#bb8753]" />

              <p className="font-secondary text-[8px] font-medium tracking-[0.16em] text-[#4f5360] uppercase sm:text-[9px] lg:text-[10px]">
                {data.content.eyebrow}
              </p>
            </div>


            {/* Heading */}
            <h2 className="font-primary mt-6 max-w-[600px] text-[34px] leading-[1.08] font-normal tracking-[-1.1px] text-[#172441] sm:mt-7 sm:text-[44px] md:text-[50px] lg:mt-[2vw] lg:text-[3.15vw] xl:text-[50px]">
              {data.content.heading.lineOne}
              <br />
              <span className="text-[#bb8753]">
                {data.content.heading.lineTwo}
              </span>
              <br />
              {data.content.heading.lineThree}
            </h2>


            {/* Body Copy */}
            <div className="mt-7 max-w-[590px] sm:mt-8 lg:mt-[2.3vw]">
              {data.content.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={`font-secondary text-[11px] leading-[1.75] font-normal text-[#29344b] sm:text-[12px] lg:text-[12px] xl:text-[13px] ${
                    index > 0
                      ? 'mt-5 sm:mt-6 lg:mt-[1.7vw]'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>


            {/* Closing statement */}
            <div className="mt-8 border-l border-[#bb8753] pl-4 sm:mt-9 sm:pl-5 lg:mt-[2.5vw]">
              <p className="font-primary max-w-[500px] text-[18px] leading-[1.25] tracking-[-0.3px] text-[#172441] sm:text-[21px] lg:text-[22px]">
                {data.content.closingStatement.lineOne}{' '}
                <span className="text-[#bb8753]">
                  {data.content.closingStatement.lineTwo}
                </span>
              </p>
            </div>

          </motion.div>
        </div>


        {/* =====================================================
            BOTTOM PHILOSOPHY STRIP
        ====================================================== */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.8,
            ease,
          }}
          className="mt-14 border-t border-[#172441]/10 pt-7 sm:mt-16 sm:pt-8 lg:mt-[5vw] lg:pt-[2vw]"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0">
            {data.philosophy.map((item, index) => (
              <div
                key={item.number}
                className={
                  index === 0
                    ? 'sm:border-r sm:border-[#172441]/10 sm:pr-6 lg:pr-[3vw]'
                    : index === data.philosophy.length - 1
                      ? 'sm:pl-6 lg:pl-[3vw]'
                      : 'sm:border-r sm:border-[#172441]/10 sm:px-6 lg:px-[3vw]'
                }
              >
                <p className="font-secondary text-[8px] tracking-[0.16em] text-[#4f5360] uppercase">
                  {item.number} — {item.title}
                </p>

                <p className="font-primary mt-2 text-[18px] leading-tight text-[#172441] lg:text-[20px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}