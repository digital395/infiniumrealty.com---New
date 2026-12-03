'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import ContactForm from './enquiry';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

type ContactDetail = {
  readonly id: number;
  readonly icon: 'location' | 'email' | 'phone';
  readonly title: string;
  readonly lines?: readonly string[];
  readonly value?: string;
  readonly href?: string;
};
type ContactSectionData = {
  readonly eyebrow: string;
  readonly heading: {
    readonly lineOne: string;
  };
  readonly description: string;
  readonly details: readonly ContactDetail[];
  readonly form: {
    readonly eyebrow: string;
  };
};

type ContactSectionProps = {
  data: ContactSectionData;
};

const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease,
    },
  },
};

const detailVariants = {
  hidden: {
    opacity: 0,
    x: -12,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease,
    },
  },
};

export default function ContactSection({ data }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: {
          once: true,
          amount: 0.18,
        },
      };

  return (
    <section className="w-full px-4 py-14 sm:px-6 sm:py-18 md:px-10 md:py-22 lg:px-8 lg:py-28">
      <div className="relative mx-auto w-full max-w-[1340px]">
        <div className="border-brand-navy/8 relative overflow-hidden rounded-[24px] border bg-[#fbfaf8] shadow-[0_30px_90px_rgba(18,35,54,0.08)] sm:rounded-[30px] lg:rounded-[36px]">
          {/* Subtle texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.018]"
            style={{
              backgroundImage: `
                radial-gradient(circle at 20% 20%, #122336 0.7px, transparent 0.8px),
                radial-gradient(circle at 80% 70%, #122336 0.7px, transparent 0.8px)
              `,
              backgroundSize: '24px 24px, 30px 30px',
            }}
          />

          {/* Gold edge accent */}
          <div
            aria-hidden="true"
            className="from-brand-gold/60 via-brand-gold/15 absolute top-0 left-0 h-full w-px bg-gradient-to-b to-transparent"
          />

          <div className="relative z-10 grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* LEFT */}
            <motion.div
              {...revealProps}
              variants={containerVariants}
              className="px-6 py-9 sm:px-9 sm:py-11 md:px-12 md:py-14 lg:py-16 xl:py-20"
            >
              {/* Eyebrow */}
              <motion.div variants={itemVariants} className="mb-5 flex items-center gap-3 sm:mb-6">
                <span className="bg-brand-gold h-px w-8 sm:w-10" />

                <span className="text-brand-gold text-[12px] font-semibold tracking-[0.24em] uppercase sm:text-[13px]">
                  {data.eyebrow}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.div variants={itemVariants}>
                <h2 className="text-brand-navy max-w-2xl text-[clamp(2.25rem,4.3vw,4rem)] leading-[1.08] font-medium tracking-[-0.035em]">
                  {data.heading.lineOne}
                </h2>

                <p className="text-brand-navy/60 mt-5 max-w-xl text-[16px] leading-[1.8] sm:mt-6 sm:text-[17px] lg:text-[18px]">
                  {data.description}
                </p>
              </motion.div>

              {/* Contact details */}
              <motion.div
                variants={containerVariants}
                className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4"
              >
                {data.details.map((detail) => (
                  <motion.div
                    key={detail.id}
                    variants={detailVariants}
                    className="group border-brand-navy/8 hover:border-brand-gold/30 relative flex min-h-[112px] overflow-hidden rounded-xl border bg-white/70 p-4 transition-all duration-500 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_30px_rgba(18,35,54,0.06)] sm:p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-gold absolute inset-y-0 left-0 w-px origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
                    />

                    <div className="flex w-full items-start gap-3.5">
                      <span className="bg-brand-navy/[0.045] text-brand-gold group-hover:bg-brand-gold/10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300">
                        {detail.icon === 'location' && <MapPin size={19} strokeWidth={1.5} />}

                        {detail.icon === 'email' && <Mail size={19} strokeWidth={1.5} />}

                        {detail.icon === 'phone' && <Phone size={19} strokeWidth={1.5} />}
                      </span>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <h3 className="text-brand-navy text-[15px] font-semibold tracking-[-0.01em] sm:text-[16px]">
                          {detail.title}
                        </h3>

                        {detail.lines ? (
                          <div className="text-brand-navy/55 mt-1.5 space-y-0.5 text-[14px] leading-[1.7] sm:text-[15px]">
                            {detail.lines.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        ) : (
                          <Link
                            href={detail.href || '#'}
                            className="text-brand-navy/55 hover:text-brand-gold focus-visible:ring-brand-gold/40 mt-1.5 inline-flex max-w-full items-center gap-1 text-[14px] leading-[1.7] transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none sm:text-[15px]"
                          >
                            <span className="min-w-0 break-all">{detail.value}</span>

                            <ArrowUpRight
                              size={15}
                              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT — FORM */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: 24,
                    }
              }
              whileInView={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: 1,
                      x: 0,
                    }
              }
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.8,
                delay: shouldReduceMotion ? 0 : 0.12,
                ease,
              }}
              className="relative flex flex-col justify-center overflow-hidden px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:py-14 xl:py-16"
            >
              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="bg-brand-gold/[0.07] pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-white/[0.025] blur-3xl"
              />

              {/* Form content */}
              <div className="relative w-full">
                {/* Form eyebrow */}
                <div className="mb-6 flex items-center gap-3 sm:mb-7">
                  <span className="bg-brand-gold h-px w-7 sm:w-9" />

                  <span className="text-brand-gold text-[12px] font-semibold tracking-[0.22em] uppercase sm:text-[13px]">
                    {data.form.eyebrow}
                  </span>
                </div>

                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
