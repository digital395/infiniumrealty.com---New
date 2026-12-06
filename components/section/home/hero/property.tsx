"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import Image, { getImageProps } from "next/image";
import { useId, useMemo } from "react";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Inter,
} from "next/font/google";

export type PropertySlideData = {
  type: "property";

  /* Desktop: 1520 x 750 | Mobile: 400 x 767 */
  backgroundImage: string;
  mobileBackgroundImage?: string;

  buildingImage: string;

  /*
   * Example:
   * eyebrow: "Where elevated living begins"
   * title: "A New Standard"
   */
  eyebrow: string;
  title: string;

  configuration?: string;
  bhk?: string;
  apartmentType?: string;

  location: string;

  rera?: string;
  reraUrl?: string;
  reraQr?: string;
};

type Props = {
  slides: ReadonlyArray<{ type: string } | PropertySlideData>;
  active: number;
  slideMs?: number;
  defaultMobileBg?: string;
  showBuildingOnMobile?: boolean;
};

/* ================================================================
 * FONTS
 * ================================================================ */

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-property-display",
  display: "swap",
});

const signatureFont = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-property-script",
  display: "swap",
});

const sansFont = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-property-sans",
  display: "swap",
});

/* ================================================================
 * BRAND TOKENS
 * ================================================================ */

const NAVY = "#182238";
const NAVY_DEEP = "#101827";
const CREAM = "#FFF9ED";
const GOLD = "#D89A5B";
const GOLD_LIGHT = "#E8BC8C";
const WHITE = "#FFFFFF";

/* ================================================================
 * SCALE
 * ================================================================ */

const DESKTOP_SCALE = 1.6;
const MOBILE_SCALE = 0.88;

const I_SIZE = 165;
const I_TOP = -10;

const EYEBROW_SIZE = 17;
const TITLE_SIZE = 36;

const TEXT_LEFT = 86;

export default function PropertyHeroSlide({
  slides,
  active,
  slideMs = 5000,
  defaultMobileBg = "/images/banner/mobile-bg.webp",
  showBuildingOnMobile = true,
}: Props) {
  const reduce = !!useReducedMotion();

  const uid = useId().replace(/:/g, "");

  const ease = [0.22, 1, 0.36, 1] as const;

  /* ================================================================
   * RESPONSIVE UNIT HELPERS
   * ================================================================ */

  const desk = (px: number, min = 0) => {
    const value = `${((px * DESKTOP_SCALE) / 15.2).toFixed(3)}cqw`;

    return min ? `max(${min}px, ${value})` : value;
  };

  const mob = (px: number, min = 0) => {
    const value = `${((px * MOBILE_SCALE) / 4).toFixed(3)}cqw`;

    return min ? `max(${Math.min(min, 8)}px, ${value})` : value;
  };

  /* ================================================================
   * ANIMATION
   * ================================================================ */

  const variants = useMemo(() => {
    const transition = (duration: number) => ({
      duration,
      ease,
    });

    return {
      group: {
        hidden: {
          opacity: 1,
        },

        show: {
          opacity: 1,

          transition: {
            staggerChildren: reduce ? 0 : 0.1,
            delayChildren: reduce ? 0 : 0.12,
          },
        },

        exit: {
          opacity: 0,

          transition: {
            duration: reduce ? 0 : 0.25,
          },
        },
      } satisfies Variants,

      rise: {
        hidden: {
          opacity: 0,
          y: reduce ? 0 : 24,
        },

        show: {
          opacity: 1,
          y: 0,

          transition: transition(0.8),
        },
      } satisfies Variants,

      letter: {
        hidden: {
          opacity: 0,
          y: reduce ? 0 : 25,
          scale: reduce ? 1 : 0.92,
          rotate: reduce ? 0 : -4,
        },

        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,

          transition: transition(1.15),
        },
      } satisfies Variants,

      titleReveal: {
        hidden: reduce
          ? {
              opacity: 0,
            }
          : {
              y: "110%",
            },

        show: {
          opacity: 1,
          y: 0,

          transition: transition(1),
        },
      } satisfies Variants,

      arc: {
        hidden: reduce
          ? {
              opacity: 0,
            }
          : {
              opacity: 1,
              clipPath: "inset(100% 0 0 0)",
            },

        show: {
          opacity: 1,
          clipPath: "inset(0% 0 0 0)",

          transition: {
            duration: reduce ? 0 : 1.8,
            ease: "easeInOut",
            delay: reduce ? 0 : 0.15,
          },
        },
      } satisfies Variants,

      band: {
        hidden: {
          opacity: 0,
          scaleX: reduce ? 1 : 0,
        },

        show: {
          opacity: 1,
          scaleX: 1,

          transition: transition(1),
        },
      } satisfies Variants,
    };
  }, [reduce]);

  /* ================================================================
   * TYPE GUARD
   * ================================================================ */

  const isProperty = (
    slide: { type: string },
  ): slide is PropertySlideData => slide.type === "property";

  const current = slides[active];

  const slide =
    current && isProperty(current)
      ? current
      : null;

  /* ================================================================
   * BACKGROUND
   * ================================================================ */

  const renderBackground = (
    desktop: string,
    mobile: string,
    priority: boolean,
  ) => {
    const common = {
      alt: "",
      fill: true,
      sizes: "100vw",
      priority,
      quality: 85,
      className: "object-cover object-center",
    };

    const {
      props: desktopProps,
    } = getImageProps({
      ...common,
      src: desktop,
    });

    const {
      props: {
        srcSet: mobileSet,
        ...mobileProps
      },
    } = getImageProps({
      ...common,
      src: mobile,
    });

    return (
      <picture className="absolute inset-0 block h-full w-full">
        <source
          media="(min-width: 768px)"
          srcSet={desktopProps.srcSet}
        />

        <source
          media="(max-width: 767px)"
          srcSet={mobileSet}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...mobileProps}
          alt=""
        />
      </picture>
    );
  };

  if (!slide) {
    return null;
  }

  /* ================================================================
   * HEADLINE
   * ================================================================ */

  const renderHeadline = (
    unit: (px: number, min?: number) => string,
  ) => {
    const words = slide.eyebrow
      .trim()
      .split(/\s+/);

    const lead = words
      .slice(0, -2)
      .join(" ");

    const tail = words
      .slice(-2)
      .join(" ");

    const firstLetter = slide.title.charAt(0);

    const restOfTitle = slide.title.slice(1);

    const chip =
      "whitespace-nowrap rounded-sm bg-[#182238] font-medium uppercase leading-none text-[#FFF9ED]";

    const chipStyle = {
      fontFamily: "var(--font-property-sans)",
      fontSize: unit(10.5, 10),
      letterSpacing: "0.15em",

      padding: `
        ${unit(5, 3)}
        ${unit(9, 6)}
      `,

      boxShadow:
        "0 10px 22px -12px rgba(24,34,56,0.9)",
    };

    return (
      <div
        className={`${displayFont.variable} ${signatureFont.variable} ${sansFont.variable} relative`}
        style={{
          width: unit(370),
          height: unit(170),
        }}
      >
        {/* ======================================================
            LARGE SIGNATURE LETTER
            ====================================================== */}

        <motion.span
          variants={variants.letter}
          aria-hidden
          className="absolute"
          style={{
            left: 0,
            top: unit(I_TOP),

            fontFamily:
              "var(--font-property-script)",

            fontSize: unit(I_SIZE),

            lineHeight: 0.78,

            color: GOLD,

            textShadow:
              "0 8px 32px rgba(24,34,56,0.18)",

            zIndex: 2,
          }}
        >
          {firstLetter}
        </motion.span>

        {/* ======================================================
            EYEBROW
            ====================================================== */}

        <motion.p
          variants={variants.rise}
          className="absolute whitespace-nowrap uppercase"
          style={{
            left: unit(TEXT_LEFT),
            top: unit(46),

            fontFamily:
              "var(--font-property-sans)",

            fontSize: unit(EYEBROW_SIZE, 11),

            lineHeight: 1,

            letterSpacing: "0.04em",

            color: NAVY,

            fontWeight: 400,
          }}
        >
          {lead && (
            <span className="font-light">
              {lead}{" "}
            </span>
          )}

          <span
            style={{
              color: NAVY_DEEP,
              fontWeight: 700,
            }}
          >
            {tail}
          </span>
        </motion.p>

        {/* ======================================================
            MAIN TITLE
            ====================================================== */}

        <span
          className="absolute block overflow-hidden whitespace-nowrap"
          style={{
            left: unit(TEXT_LEFT - 2),
            top: unit(70),

            paddingBottom: unit(7),
            paddingRight: unit(10),
          }}
        >
          <motion.h1
            variants={variants.titleReveal}
            aria-label={slide.title}
            style={{
              fontFamily:
                "var(--font-property-display)",

              fontSize: unit(TITLE_SIZE, 20),

              lineHeight: 0.95,

              letterSpacing: "0.015em",

              color: WHITE,

              fontWeight: 400,

              textTransform: "uppercase",

              textShadow:
                "0 3px 26px rgba(16,24,39,0.28)",
            }}
          >
            <span aria-hidden>
              {restOfTitle}
            </span>
          </motion.h1>
        </span>

        {/* ======================================================
            GOLD ACCENT LINE
            ====================================================== */}

        <motion.div
          variants={variants.rise}
          className="absolute"
          style={{
            left: unit(TEXT_LEFT),
            top: unit(118),

            width: unit(54),
            height: unit(2),

            background:
              `linear-gradient(
                90deg,
                ${GOLD},
                ${GOLD_LIGHT}
              )`,
          }}
        />

        {/* ======================================================
            PROPERTY DETAILS
            ====================================================== */}

        <motion.div
          variants={variants.rise}
          className="absolute flex items-center"
          style={{
            left: unit(-8),
            top: unit(137),

            width: unit(370),

            gap: unit(10, 4),
          }}
        >
          {slide.configuration && (
            <span
              className={chip}
              style={chipStyle}
            >
              {slide.configuration}
            </span>
          )}

          {slide.bhk && (
            <span
              className="whitespace-nowrap"
              style={{
                fontFamily:
                  "var(--font-property-display)",

                fontSize: unit(15, 12),

                lineHeight: 1,

                letterSpacing: "0.03em",

                color: CREAM,

                fontWeight: 600,
              }}
            >
              {slide.bhk}
            </span>
          )}

          {slide.apartmentType && (
            <span
              className={chip}
              style={chipStyle}
            >
              {slide.apartmentType}
            </span>
          )}
        </motion.div>
      </div>
    );
  };

  return (
    <div
      className={`
        ${displayFont.variable}
        ${signatureFont.variable}
        ${sansFont.variable}
        absolute inset-0 overflow-hidden
        [container-type:inline-size]
      `}
    >
      {/* ==========================================================
          BACKGROUND
          ========================================================== */}

      <AnimatePresence mode="sync">
        <motion.div
          key={`background-${active}`}
          initial={{
            opacity: 0,
            scale: reduce ? 1 : 1.02,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: reduce ? 0 : 0.8,
          }}
          className="absolute inset-0 z-0"
        >
          {renderBackground(
            slide.backgroundImage,
            slide.mobileBackgroundImage ??
              defaultMobileBg,
            true,
          )}
        </motion.div>
      </AnimatePresence>

      {/* ==========================================================
          DARK PREMIUM OVERLAY
          ========================================================== */}

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(16,24,39,0.28) 0%,
              rgba(16,24,39,0.08) 38%,
              rgba(16,24,39,0.02) 65%,
              rgba(16,24,39,0.16) 100%
            )
          `,
        }}
      />

      {/* ==========================================================
          NAVY ARC
          ========================================================== */}

      <AnimatePresence mode="sync">
        <motion.div
          key={`arc-${active}`}
          variants={variants.arc}
          initial="hidden"
          animate="show"
          exit={{
            opacity: 0,
            transition: {
              duration: reduce ? 0 : 0.25,
            },
          }}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[3]"
        >
          {/* DESKTOP */}

          <svg
            viewBox="0 0 1520 750"
            preserveAspectRatio="none"
            fill="none"
            className="hidden h-full w-full md:block"
          >
            <defs>
              <linearGradient
                id={`${uid}-dg`}
                gradientUnits="userSpaceOnUse"
                x1="610"
                y1="750"
                x2="670"
                y2="0"
              >
                <stop
                  offset="0"
                  stopColor={NAVY}
                  stopOpacity="0"
                />

                <stop
                  offset="0.18"
                  stopColor={NAVY}
                  stopOpacity="0.30"
                />

                <stop
                  offset="0.5"
                  stopColor={NAVY}
                  stopOpacity="0.72"
                />

                <stop
                  offset="0.85"
                  stopColor={NAVY}
                  stopOpacity="0.38"
                />

                <stop
                  offset="1"
                  stopColor={NAVY}
                  stopOpacity="0"
                />
              </linearGradient>

              <filter
                id={`${uid}-db`}
                x="-30%"
                y="-10%"
                width="160%"
                height="120%"
              >
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>

            <path
              d="
                M560 -10
                C700 40 790 260 730 470
                C700 580 650 670 600 760
                C634 668 682 574 712 466
                C772 262 686 44 560 -10 Z
              "
              fill={`url(#${uid}-dg)`}
              filter={`url(#${uid}-db)`}
              opacity="0.65"
            />

            <path
              d="
                M560 -10
                C700 40 790 260 730 470
                C700 580 650 670 600 760
                C634 668 682 574 712 466
                C772 262 686 44 560 -10 Z
              "
              fill={`url(#${uid}-dg)`}
            />
          </svg>

          {/* MOBILE */}

          <svg
            viewBox="0 0 400 767"
            preserveAspectRatio="none"
            fill="none"
            className="block h-full w-full md:hidden"
          >
            <defs>
              <linearGradient
                id={`${uid}-mg`}
                gradientUnits="userSpaceOnUse"
                x1="330"
                y1="767"
                x2="290"
                y2="0"
              >
                <stop
                  offset="0"
                  stopColor={NAVY}
                  stopOpacity="0"
                />

                <stop
                  offset="0.18"
                  stopColor={NAVY}
                  stopOpacity="0.30"
                />

                <stop
                  offset="0.5"
                  stopColor={NAVY}
                  stopOpacity="0.68"
                />

                <stop
                  offset="0.85"
                  stopColor={NAVY}
                  stopOpacity="0.35"
                />

                <stop
                  offset="1"
                  stopColor={NAVY}
                  stopOpacity="0"
                />
              </linearGradient>

              <filter
                id={`${uid}-mb`}
                x="-30%"
                y="-10%"
                width="160%"
                height="120%"
              >
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>

            <path
              d="
                M270 -10
                C350 40 410 260 385 470
                C372 580 350 680 330 780
                C346 684 362 582 372 466
                C396 262 352 44 270 -10 Z
              "
              fill={`url(#${uid}-mg)`}
              filter={`url(#${uid}-mb)`}
              opacity="0.65"
            />

            <path
              d="
                M270 -10
                C350 40 410 260 385 470
                C372 580 350 680 330 780
                C346 684 362 582 372 466
                C396 262 352 44 270 -10 Z
              "
              fill={`url(#${uid}-mg)`}
            />
          </svg>
        </motion.div>
      </AnimatePresence>

      {/* ==========================================================
          LOCATION BAND
          ========================================================== */}

      <AnimatePresence mode="sync">
        <motion.div
          key={`band-${active}`}
          variants={variants.band}
          initial="hidden"
          animate="show"
          exit={{
            opacity: 0,
            transition: {
              duration: reduce ? 0 : 0.25,
            },
          }}
          style={{
            transformOrigin: "left",

            background: `
              linear-gradient(
                90deg,
                rgba(255,249,237,0.08) 0%,
                rgba(255,249,237,0.40) 45%,
                rgba(255,249,237,0.10) 100%
              )
            `,
          }}
          className="
            pointer-events-none absolute inset-x-0 z-[4]
            top-[43%]
            h-[clamp(30px,8cqw,44px)]
            md:top-[70%]
            md:h-[max(32px,3.2cqw)]
            border-y border-[#FFF9ED]/45
            backdrop-blur-[4px]
          "
        >
          <div
            className="
              absolute inset-y-0
              flex items-center justify-center
              left-0 w-full
              md:left-[11%] md:w-[37%]
            "
          >
            <span
              className="
                whitespace-nowrap
                uppercase
                font-semibold
                text-[max(10px,3cqw)]
                tracking-[0.42em]
                md:text-[max(10px,1.05cqw)]
                md:tracking-[0.5em]
              "
              style={{
                fontFamily:
                  "var(--font-property-sans)",

                color: NAVY,

                paddingLeft: "0.5em",
              }}
            >
              {slide.location}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ==========================================================
          BUILDING
          ========================================================== */}

      <AnimatePresence mode="wait">
        {showBuildingOnMobile && (
          <motion.div
            key={`building-${active}`}
            initial={{
              opacity: 0,
              y: reduce ? 0 : "100%",
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: reduce ? 0 : "8%",
            }}
            transition={{
              duration: reduce ? 0 : 1.25,
              delay: reduce ? 0 : 0.05,
              ease,
            }}
            className="
              pointer-events-none
              absolute inset-0 z-[5]
            "
          >
            <motion.div
              initial={{
                scale: 1,
              }}
              animate={{
                scale: reduce ? 1 : 1.035,
              }}
              transition={{
                duration:
                  reduce
                    ? 0
                    : slideMs / 1000,

                ease: "linear",
              }}
              style={{
                transformOrigin: "50% 100%",
              }}
              className="
                absolute bottom-0
                left-1/2
                flex h-[64%]
                -translate-x-1/2
                justify-center

                md:left-auto
                md:right-[2.5%]
                md:h-[96%]
                md:translate-x-0
                md:justify-end
              "
            >
              <Image
                src={slide.buildingImage}
                alt=""
                width={1200}
                height={1300}
                priority
                sizes="
                  (min-width: 768px) 52vw,
                  100vw
                "
                className="
                  h-full
                  w-auto
                  max-w-none
                  select-none
                  object-contain
                "
                draggable={false}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================================
          COPY
          ========================================================== */}

      <AnimatePresence mode="wait">
        <motion.div
          key={`copy-${active}`}
          variants={variants.group}
          initial="hidden"
          animate="show"
          exit="exit"
          className="
            pointer-events-none
            absolute inset-0 z-10
          "
        >
          {/* DESKTOP */}

          <div
            className="absolute hidden md:block"
            style={{
              left: "11%",
              top: "23%",
            }}
          >
            {renderHeadline(desk)}
          </div>

          {/* MOBILE */}

          <div
            className="
              absolute
              left-[9%]
              top-[11%]
              md:hidden
            "
          >
            {renderHeadline(mob)}
          </div>

          {/* ======================================================
              RERA
              ====================================================== */}

          {slide.rera && (
            <motion.div
              variants={variants.rise}
              className="
                pointer-events-auto
                absolute
                flex
                items-center
                gap-2.5

                bottom-[5%]
                right-[4%]

                rounded-md
                bg-[#FFF9ED]/85
                px-2.5
                py-1.5

                text-[#182238]

                backdrop-blur-md

                md:bottom-[7%]
                md:left-[7.4%]
                md:right-auto

                md:gap-[0.9cqw]
                md:rounded-none
                md:bg-transparent
                md:p-0
                md:backdrop-blur-none
              "
            >
              {slide.reraQr && (
                <>
                  <Image
                    src={slide.reraQr}
                    alt="RERA QR code"
                    width={64}
                    height={64}
                    className="
                      h-9 w-9
                      md:h-[max(42px,3.1cqw)]
                      md:w-[max(42px,3.1cqw)]
                    "
                  />

                  <span
                    aria-hidden
                    className="
                      h-9 w-px
                      bg-[#182238]/45

                      md:h-[max(42px,3.1cqw)]
                    "
                  />
                </>
              )}

              <div
                className="
                  text-[9px]
                  leading-[1.45]
                  md:text-[max(9.5px,0.78cqw)]
                "
                style={{
                  fontFamily:
                    "var(--font-property-sans)",
                }}
              >
                <p className="font-semibold">
                  RERA
                </p>

                <p>
                  {slide.rera}
                </p>

                {slide.reraUrl && (
                  <p>
                    {slide.reraUrl}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}