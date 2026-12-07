'use client';

import Link from 'next/link';
import { useMemo, type ReactNode } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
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
const expoOut = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------
   Glass text (for dark backgrounds)
-------------------------------------------- */

const clip = {
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
} as const;

function GlassText({
  children,
  duration = 6,
  animateShine = true,
}: {
  children: ReactNode;
  duration?: number;
  animateShine?: boolean;
}) {
  return (
    <span className="relative isolate inline-block">
      <span
        className="relative inline-block"
        style={{
          ...clip,
          backgroundImage:
            'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(215,225,243,0.92) 40%, rgba(150,168,205,0.7) 100%)',
          filter:
            'drop-shadow(0 1px 0 rgba(255,255,255,0.5)) drop-shadow(0 16px 30px rgba(0,0,0,0.35))',
        }}
      >
        {children}
      </span>

      {animateShine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 inline-block"
          style={{
            ...clip,
            backgroundImage:
              'linear-gradient(105deg, transparent 0%, transparent 38%, rgba(212,175,55,0.15) 43%, rgba(212,175,55,0.95) 48%, rgba(255,230,150,1) 50%, rgba(212,175,55,0.85) 52%, rgba(212,175,55,0.15) 57%, transparent 62%, transparent 100%)',
            backgroundSize: '280% 100%',
            backgroundRepeat: 'no-repeat',
          }}
          initial={{ backgroundPosition: '120% 50%' }}
          animate={{ backgroundPosition: ['120% 50%', '-120% 50%'] }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

/* -------------------------------------------
   Variants
-------------------------------------------- */

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const lineVariants: Variants = {
  hidden: { y: '110%', opacity: 0, filter: 'blur(12px)' },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 1.2, ease: expoOut },
  },
};

const detailVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } },
};

/* -------------------------------------------
   Icons
-------------------------------------------- */

function DetailIcon({ icon }: { icon: ContactDetail['icon'] }) {
  if (icon === 'location') return <MapPin size={19} strokeWidth={1.5} />;
  if (icon === 'email') return <Mail size={19} strokeWidth={1.5} />;
  return <Phone size={19} strokeWidth={1.5} />;
}

/* -------------------------------------------
   CTA buttons
-------------------------------------------- */

function PrimaryCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-brand-gold py-2 pr-2 pl-6 text-[14px] font-semibold tracking-[0.02em] text-brand-navy shadow-[0_18px_50px_-12px_rgba(212,175,55,0.6)] transition-all duration-500 hover:shadow-[0_22px_60px_-10px_rgba(212,175,55,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[15px]"
    >
      {/* shine sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-[18deg] bg-linear-to-r from-transparent via-white/70 to-transparent blur-sm transition-all duration-[1100ms] ease-out group-hover:left-[130%]"
      />

      <span className="relative">{children}</span>

      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-brand-navy text-brand-gold transition-transform duration-500 group-hover:rotate-45 sm:h-11 sm:w-11">
        <ArrowUpRight size={18} strokeWidth={1.8} />
      </span>
    </Link>
  );
}

function GhostCta({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-white/25 bg-white/10 px-6 py-[15px] text-[14px] font-medium tracking-[0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:border-brand-gold/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[15px]"
    >
      <span className="relative">{children}</span>
      <ArrowUpRight
        size={16}
        className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

/* -------------------------------------------
   Section
-------------------------------------------- */

export default function ContactSection({ data }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.18 },
      };

  // split the heading into two lines
  const { lineOne, lineTwo } = useMemo(() => {
    const words = data.heading.lineOne.split(' ');
    const mid = Math.ceil(words.length / 2);
    return {
      lineOne: words.slice(0, mid).join(' '),
      lineTwo: words.slice(mid).join(' '),
    };
  }, [data.heading.lineOne]);

  const phone = data.details.find((d) => d.icon === 'phone');
  const email = data.details.find((d) => d.icon === 'email');

  return (
    <section className="w-full px-4 py-14 sm:px-6 sm:py-18 md:px-10 md:py-22 lg:px-8 lg:py-28">
      <div className="relative mx-auto w-full max-w-335">
        <div className="relative overflow-hidden rounded-3xl border border-brand-navy/10 bg-[#fbfaf8] shadow-[0_40px_110px_-30px_rgba(18,35,54,0.45)] sm:rounded-[30px] lg:rounded-[40px]">
          <div className="relative grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* =====================================================
                LEFT — dark CTA panel
            ===================================================== */}
            <motion.div
              {...revealProps}
              variants={containerVariants}
              className="relative isolate overflow-hidden bg-brand-navy px-6 py-10 sm:px-9 sm:py-12 md:px-12 md:py-14 lg:py-16 xl:px-16 xl:py-20"
            >
              {/* moving colour blobs */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -top-32 -left-24 -z-10 h-[420px] w-[420px] rounded-full bg-brand-gold/[0.22] blur-[110px]"
                animate={shouldReduceMotion ? undefined : { x: [0, 70, 0], y: [0, 40, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-24 -bottom-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4a6fb5]/[0.28] blur-[120px]"
                animate={shouldReduceMotion ? undefined : { x: [0, -60, 0], y: [0, -30, 0] }}
                transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* dot pattern */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                style={{
                  backgroundImage: 'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
                  backgroundSize: '22px 22px',
                }}
              />

              {/* giant infinity watermark */}
              <svg
                aria-hidden
                viewBox="0 0 32 16"
                className="pointer-events-none absolute -right-10 bottom-6 -z-10 w-[420px] opacity-[0.05] sm:w-[560px]"
                fill="none"
              >
                <path
                  d="M16 8c-2.6-3.4-5-5-7.6-5C5.4 3 3 5.2 3 8s2.4 5 5.4 5c2.6 0 5-1.6 7.6-5Zm0 0c2.6 3.4 5 5 7.6 5 3 0 5.4-2.2 5.4-5s-2.4-5-5.4-5C21 3 18.6 4.6 16 8Z"
                  stroke="#ffffff"
                  strokeWidth="0.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* eyebrow */}
              <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3 sm:mb-7">
                <span className="h-px w-8 bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.6)] sm:w-10" />
                <span className="text-[12px] font-semibold tracking-[0.26em] text-brand-gold uppercase sm:text-[13px]">
                  {data.eyebrow}
                </span>
              </motion.div>

              {/* big glass heading */}
              <h2 className="font-primary text-[44px] leading-[1] font-normal tracking-[-0.035em] sm:text-[64px] lg:text-[62px] xl:text-[80px]">
                <span className="block overflow-hidden pb-[0.1em]">
                  <motion.span variants={lineVariants} className="block">
                    <GlassText duration={7} animateShine={!shouldReduceMotion}>
                      {lineOne}
                    </GlassText>
                  </motion.span>
                </span>
                {lineTwo && (
                  <span className="block overflow-hidden pb-[0.14em]">
                    <motion.span variants={lineVariants} className="block">
                      <GlassText duration={5.2} animateShine={!shouldReduceMotion}>
                        <span className="italic">{lineTwo}</span>
                      </GlassText>
                    </motion.span>
                  </span>
                )}
              </h2>

              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-xl text-[15px] leading-[1.85] text-white/65 sm:mt-7 sm:text-[16px] lg:text-[17px]"
              >
                {data.description}
              </motion.p>

              {/* CTA buttons */}
              {(phone?.href || email?.href) && (
                <motion.div
                  variants={itemVariants}
                  className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4"
                >
                  {phone?.href && <PrimaryCta href={phone.href}>Call us now</PrimaryCta>}
                  {email?.href && <GhostCta href={email.href}>Send an email</GhostCta>}
                </motion.div>
              )}

              {/* divider */}
              <motion.span
                variants={{
                  hidden: { scaleX: 0, opacity: 0 },
                  visible: { scaleX: 1, opacity: 1, transition: { duration: 1.2, ease } },
                }}
                className="mt-10 block h-px w-full origin-left bg-linear-to-r from-brand-gold/60 via-white/15 to-transparent sm:mt-12"
              />

              {/* contact details (glass) */}
              <motion.div
                variants={containerVariants}
                className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4"
              >
                {data.details.map((detail) => (
                  <motion.div
                    key={detail.id}
                    variants={detailVariants}
                    className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.06] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_20px_40px_-24px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-white/[0.1] sm:p-5 ${
                      detail.icon === 'location' ? 'sm:col-span-2' : ''
                    }`}
                  >
                    {/* top hairline */}
                    <span
                      aria-hidden
                      className="absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-brand-gold/70 to-transparent opacity-50 transition-all duration-500 group-hover:inset-x-[4%] group-hover:opacity-100"
                    />

                    <div className="flex w-full items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-brand-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors duration-300 group-hover:bg-brand-gold group-hover:text-brand-navy">
                        <DetailIcon icon={detail.icon} />
                      </span>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-white sm:text-[16px]">
                          {detail.title}
                        </h3>

                        {detail.lines ? (
                          <div className="mt-1.5 space-y-0.5 text-[14px] leading-[1.7] text-white/60 sm:text-[15px]">
                            {detail.lines.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        ) : (
                          <Link
                            href={detail.href || '#'}
                            className="mt-1.5 inline-flex max-w-full items-center gap-1 text-[14px] leading-[1.7] text-white/60 transition-colors duration-300 hover:text-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold/50 focus-visible:outline-none sm:text-[15px]"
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

            {/* =====================================================
                RIGHT — glass form card
            ===================================================== */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 40, filter: 'blur(8px)' }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: shouldReduceMotion ? 0 : 1, delay: 0.1, ease: expoOut }}
              className="relative isolate flex flex-col justify-center overflow-hidden px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-8 lg:py-14 xl:px-12 xl:py-16"
            >
              {/* colour blobs for the glass to blur */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-gold/[0.18] blur-3xl"
                animate={shouldReduceMotion ? undefined : { x: [0, -40, 0], y: [0, 30, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-brand-navy/[0.1] blur-3xl"
              />

              {/* glass card */}
              <div className="relative overflow-hidden rounded-[26px] border border-white/80 bg-white/60 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-14px_30px_rgba(212,175,55,0.06),0_40px_90px_-35px_rgba(18,35,54,0.45)] backdrop-blur-2xl sm:p-8 xl:p-10">
                {/* gold hairline */}
                <span
                  aria-hidden
                  className="absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-brand-gold to-transparent"
                />

                {/* live dot */}
                <span
                  aria-hidden
                  className="absolute top-6 right-6 flex h-2.5 w-2.5 sm:top-8 sm:right-8"
                >
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-70" />
                  )}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-gold shadow-[0_0_10px_2px_rgba(212,175,55,0.6)]" />
                </span>

                <div className="mb-6 flex items-center gap-3 sm:mb-7">
                  <span className="h-px w-7 bg-brand-gold sm:w-9" />
                  <span className="text-[12px] font-semibold tracking-[0.22em] text-brand-gold uppercase sm:text-[13px]">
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