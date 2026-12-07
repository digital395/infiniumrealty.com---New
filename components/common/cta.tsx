'use client';

import Link from 'next/link';
import { useMemo, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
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
  /** Detail cards to leave out, e.g. ['location', 'email', 'phone'] */
  hide?: readonly ContactDetail['icon'][];
};

/* -------------------------------------------
   Hardcoded contact information
-------------------------------------------- */

const OFFICE_EMAIL = 'sales@infiniumrealty.com';

const OFFICE_PHONE = '+91-97870-10000';

const OFFICE_PHONE_HREF = 'tel:+919787010000';

/* -------------------------------------------
   Easing
-------------------------------------------- */

const ease = [0.22, 1, 0.36, 1] as const;

const expoOut = [0.16, 1, 0.3, 1] as const;

/* -------------------------------------------
   Glass text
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
            'drop-shadow(0 1px 0 rgba(255,255,255,0.5)) drop-shadow(0 10px 20px rgba(0,0,0,0.35))',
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
          animate={{
            backgroundPosition: ['120% 50%', '-120% 50%'],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: 'linear',
          }}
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
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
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

const lineVariants: Variants = {
  hidden: {
    y: '110%',
    opacity: 0,
    filter: 'blur(10px)',
  },
  visible: {
    y: '0%',
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1,
      ease: expoOut,
    },
  },
};

const detailVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
    scale: 0.97,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: expoOut,
    },
  },
};

/* -------------------------------------------
   Icons
-------------------------------------------- */

function DetailIcon({
  icon,
}: {
  icon: ContactDetail['icon'];
}) {
  if (icon === 'location') {
    return <MapPin size={17} strokeWidth={1.5} />;
  }

  if (icon === 'email') {
    return <Mail size={17} strokeWidth={1.5} />;
  }

  return <Phone size={17} strokeWidth={1.5} />;
}

/* -------------------------------------------
   Primary CTA
-------------------------------------------- */

function PrimaryCta({
  href,
  children,
  reduce,
}: {
  href: string;
  children: ReactNode;
  reduce: boolean;
}) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-brand-gold py-1.5 pr-1.5 pl-5 text-[13px] font-semibold tracking-[0.02em] text-brand-navy shadow-[0_14px_40px_-12px_rgba(212,175,55,0.6)] transition-shadow duration-500 hover:shadow-[0_18px_50px_-10px_rgba(212,175,55,0.9)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[14px]"
    >
      {!reduce && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-[18deg] bg-linear-to-r from-transparent via-white/70 to-transparent blur-sm"
          animate={{
            x: ['0%', '620%'],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            repeatDelay: 3,
            ease: 'easeInOut',
          }}
        />
      )}

      <span className="relative">{children}</span>

      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-brand-navy text-brand-gold transition-transform duration-500 group-hover:rotate-45">
        {!reduce && (
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full border border-brand-navy/60"
            initial={{
              scale: 1,
              opacity: 0.7,
            }}
            animate={{
              scale: 1.7,
              opacity: 0,
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        )}

        <ArrowUpRight size={16} strokeWidth={1.8} />
      </span>
    </Link>
  );
}

/* -------------------------------------------
   Ghost CTA
-------------------------------------------- */

function GhostCta({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/25 bg-white/10 px-5 py-[11px] text-[13px] font-medium tracking-[0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_26px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:border-brand-gold/60 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[14px]"
    >
      <span className="relative">{children}</span>

      <ArrowUpRight
        size={15}
        className="relative transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

/* -------------------------------------------
   Contact detail card
-------------------------------------------- */

function DetailCard({
  detail,
  reduce,
}: {
  detail: ContactDetail;
  reduce: boolean;
}) {
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const spotlight = useMotionTemplate`
    radial-gradient(
      200px circle at ${mx}px ${my}px,
      rgba(212,175,55,0.2),
      transparent 70%
    )
  `;

  return (
    <motion.div
      variants={detailVariants}
      onMouseMove={(e) => {
        if (reduce) return;

        const r = e.currentTarget.getBoundingClientRect();

        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
className="group relative h-full overflow-hidden rounded-xl border border-white/12 bg-white/[0.06] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_16px_32px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-white/[0.1] sm:p-4"    >
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            backgroundImage: spotlight,
          }}
        />
      )}

      <span
        aria-hidden
        className="absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-brand-gold/70 to-transparent opacity-50 transition-all duration-500 group-hover:inset-x-[4%] group-hover:opacity-100"
      />

      <div className="relative flex w-full items-start gap-3">
        {/* Icon */}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-brand-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-500 group-hover:rotate-[8deg] group-hover:scale-105 group-hover:bg-brand-gold group-hover:text-brand-navy">
          <DetailIcon icon={detail.icon} />
        </span>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white sm:text-[15px]">
            {detail.title}
          </h3>

          {/* Address */}
          {detail.lines ? (
            <div className="mt-1 space-y-0.5 text-[13px] leading-[1.6] text-white/60 sm:text-[14px]">
              {detail.lines.map((line, index) => (
                <p key={`${detail.id}-${index}`}>
                  {line}
                </p>
              ))}
            </div>
          ) : detail.value ? (
            /* Email / Phone */
            <Link
              href={detail.href ?? '#'}
              className="mt-1 inline-flex max-w-full items-center gap-1 text-[13px] leading-[1.6] text-white/60 transition-colors duration-300 hover:text-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold/50 sm:text-[14px]"
            >
              <span className="min-w-0 break-all">
                {detail.value}
              </span>

              <ArrowUpRight
                size={14}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------
   Section
-------------------------------------------- */

export default function ContactSection({
  data,
  hide = [],
}: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const showLocation = !hide.includes('location');
  const showEmail = !hide.includes('email');
  const showPhone = !hide.includes('phone');
  const showSidebar = showEmail || showPhone;
  const hasDetails = showLocation || showSidebar;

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

  /* -------------------------------------------
     Heading split
  -------------------------------------------- */

  const { lineOne, lineTwo } = useMemo(() => {
    const words = data.heading.lineOne.split(' ');
    const mid = Math.ceil(words.length / 2);

    return {
      lineOne: words.slice(0, mid).join(' '),
      lineTwo: words.slice(mid).join(' '),
    };
  }, [data.heading.lineOne]);

  /* -------------------------------------------
     Hardcoded contact details
  -------------------------------------------- */

  const locationDetail: ContactDetail = {
    id: 1,
    icon: 'location',
    title: 'Location',
    lines: [
      'INFINIUM Corporate Office',
      'No. 1733/1, 2nd Floor, Trichy Rd,',
      'Olympus, Ramanathapuram,',
      'Coimbatore - 641 045',
    ],
  };

  const emailDetail: ContactDetail = {
    id: 2,
    icon: 'email',
    title: 'Email',
    value: OFFICE_EMAIL,
    href: `mailto:${OFFICE_EMAIL}`,
  };

  const phoneDetail: ContactDetail = {
    id: 3,
    icon: 'phone',
    title: 'Call',
    value: OFFICE_PHONE,
    href: OFFICE_PHONE_HREF,
  };

  return (
    <section className="w-full px-4 py-10 sm:px-6 sm:py-12 md:px-10 md:py-14 lg:px-8 lg:py-16">
      <div className="relative mx-auto w-full max-w-335">
        <div className="relative overflow-hidden rounded-3xl border border-brand-navy/10 bg-[#fbfaf8] shadow-[0_30px_90px_-30px_rgba(18,35,54,0.45)] sm:rounded-[28px] lg:rounded-[32px]">

          <div className="relative grid lg:grid-cols-[1.15fr_0.85fr]">

            {/* =====================================================
                LEFT — DARK CTA PANEL
            ===================================================== */}

            <motion.div
              {...revealProps}
              variants={containerVariants}
              className="relative isolate overflow-hidden bg-brand-navy px-5 py-7 sm:px-8 sm:py-9 md:px-10 md:py-10 lg:py-11 xl:px-12 xl:py-12"
            >

              {/* Gold moving blob */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -top-32 -left-24 -z-10 h-[380px] w-[380px] rounded-full bg-brand-gold/[0.22] blur-[110px]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: [0, 70, 0],
                        y: [0, 40, 0],
                      }
                }
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Blue moving blob */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-24 -bottom-32 -z-10 h-[380px] w-[380px] rounded-full bg-[#4a6fb5]/[0.28] blur-[120px]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: [0, -60, 0],
                        y: [0, -30, 0],
                      }
                }
                transition={{
                  duration: 17,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Dot pattern */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, #ffffff 0.7px, transparent 0.8px)',
                  backgroundSize: '22px 22px',
                }}
              />

              {/* Rotating ring */}
              <motion.svg
                aria-hidden
                viewBox="0 0 400 400"
                className="pointer-events-none absolute -top-24 -right-24 -z-10 h-[340px] w-[340px] opacity-[0.25]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotate: 360,
                      }
                }
                transition={{
                  duration: 90,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.7"
                />

                <circle
                  cx="200"
                  cy="200"
                  r="150"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.7"
                  strokeDasharray="2 8"
                />

                <circle
                  cx="200"
                  cy="10"
                  r="4"
                  fill="#ffe696"
                />
              </motion.svg>

              {/* Infinity watermark */}
              <svg
                aria-hidden
                viewBox="0 0 32 16"
                className="pointer-events-none absolute -right-8 bottom-4 -z-10 w-[320px] opacity-[0.05] sm:w-[420px]"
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

              {/* Eyebrow */}
              <motion.div
                variants={itemVariants}
                className="mb-3 flex items-center gap-3 sm:mb-4"
              >
                <motion.span
                  variants={{
                    hidden: {
                      scaleX: 0,
                    },
                    visible: {
                      scaleX: 1,
                      transition: {
                        duration: 0.9,
                        ease,
                      },
                    },
                  }}
                  className="h-px w-8 origin-left bg-brand-gold shadow-[0_0_10px_rgba(212,175,55,0.6)]"
                />

                <span className="text-[11px] font-semibold tracking-[0.24em] text-brand-gold uppercase sm:text-[12px]">
                  {data.eyebrow}
                </span>
              </motion.div>

              {/* Heading */}
              <h2 className="font-primary text-[28px] leading-[1.08] font-normal tracking-[-0.03em] sm:text-[36px] lg:text-[38px] xl:text-[46px]">
                <span className="block overflow-hidden pb-[0.1em]">
                  <motion.span
                    variants={lineVariants}
                    className="block"
                  >
                    <GlassText
                      duration={7}
                      animateShine={!shouldReduceMotion}
                    >
                      {lineOne}
                    </GlassText>
                  </motion.span>
                </span>

                {lineTwo && (
                  <span className="block overflow-hidden pb-[0.14em]">
                    <motion.span
                      variants={lineVariants}
                      className="block"
                    >
                      <GlassText
                        duration={5.2}
                        animateShine={!shouldReduceMotion}
                      >
                        <span className="italic">
                          {lineTwo}
                        </span>
                      </GlassText>
                    </motion.span>
                  </span>
                )}
              </h2>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="mt-3 max-w-lg text-[14px] leading-[1.7] text-white/65 sm:mt-4 sm:text-[15px]"
              >
                {data.description}
              </motion.p>

              {/* Divider */}
              {hasDetails && (
              <motion.span
                variants={{
                  hidden: {
                    scaleX: 0,
                    opacity: 0,
                  },
                  visible: {
                    scaleX: 1,
                    opacity: 1,
                    transition: {
                      duration: 1.2,
                      ease,
                    },
                  },
                }}
                className="mt-6 block h-px w-full origin-left bg-linear-to-r from-brand-gold/60 via-white/15 to-transparent sm:mt-7"
              />
              )}

              {/* =====================================================
                  CONTACT DETAILS
                  LOCATION LEFT
                  EMAIL + CALL RIGHT
              ===================================================== */}

              {hasDetails && (
        <motion.div
  variants={containerVariants}
  className="mt-5 flex w-full items-stretch gap-3 sm:mt-6"
>
  {/* ===================================================
      LOCATION
      Automatically matches Email + Call total height
  =================================================== */}

  {showLocation && (
  <div className="min-w-0 flex-[1.4]">
    <DetailCard
      detail={locationDetail}
      reduce={shouldReduceMotion}
    />
  </div>
  )}

  {/* ===================================================
      EMAIL + CALL
      Two equal-height cards
  =================================================== */}

  {showSidebar && (
  <div className="flex min-w-0 flex-[1.5] flex-col gap-3">
    {/* EMAIL */}
    {showEmail && (
    <div className="min-h-0 flex-1">
      <DetailCard
        detail={emailDetail}
        reduce={shouldReduceMotion}
      />
    </div>
    )}

    {/* CALL */}
    {showPhone && (
    <div className="min-h-0 flex-1">
      <DetailCard
        detail={phoneDetail}
        reduce={shouldReduceMotion}
      />
    </div>
    )}
  </div>
  )}
</motion.div>
              )}
            </motion.div>

            {/* =====================================================
                RIGHT — GLASS FORM
            ===================================================== */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: 40,
                      filter: 'blur(8px)',
                    }
              }
              whileInView={
                shouldReduceMotion
                  ? undefined
                  : {
                      opacity: 1,
                      x: 0,
                      filter: 'blur(0px)',
                    }
              }
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 1,
                delay: 0.1,
                ease: expoOut,
              }}
              className="relative isolate flex flex-col justify-center overflow-hidden px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-9 lg:px-6 lg:py-10 xl:px-9 xl:py-11"
            >

              {/* Gold blob */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 -z-10 h-80 w-80 rounded-full bg-brand-gold/[0.18] blur-3xl"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: [0, -40, 0],
                        y: [0, 30, 0],
                      }
                }
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Navy blob */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -bottom-28 -left-24 -z-10 h-72 w-72 rounded-full bg-brand-navy/[0.12] blur-3xl"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: [0, 30, 0],
                        y: [0, -24, 0],
                      }
                }
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />

              {/* Glass card */}
              <div className="relative overflow-hidden rounded-[22px] border border-white/80 bg-white/60 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-14px_30px_rgba(212,175,55,0.06),0_30px_70px_-30px_rgba(18,35,54,0.45)] backdrop-blur-2xl sm:p-6 xl:p-8">

                {/* Gold hairline */}
                <motion.span
                  aria-hidden
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          scaleX: 0,
                        }
                  }
                  whileInView={{
                    scaleX: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 1.4,
                    delay: 0.4,
                    ease,
                  }}
                  className="absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-brand-gold to-transparent"
                />

                {/* Glass sheen */}
                {!shouldReduceMotion && (
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-[18deg] bg-linear-to-r from-transparent via-white/60 to-transparent blur-md"
                    animate={{
                      x: ['0%', '620%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 6,
                      ease: 'easeInOut',
                    }}
                  />
                )}

                {/* Live dot */}
                <span
                  aria-hidden
                  className="absolute top-5 right-5 flex h-2.5 w-2.5 sm:top-6 sm:right-6"
                >
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-gold opacity-70" />
                  )}

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-gold shadow-[0_0_10px_2px_rgba(212,175,55,0.6)]" />
                </span>

                {/* Form eyebrow */}
                <div className="relative mb-4 flex items-center gap-3 sm:mb-5">
                  <span className="h-px w-7 bg-brand-gold sm:w-9" />

                  <span className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold uppercase sm:text-[12px]">
                    {data.form.eyebrow}
                  </span>
                </div>

                {/* Form */}
                <div className="relative">
                  <ContactForm />
                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}