'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

const faqs = [
  {
    question: 'Why should I choose Infinium Realty?',
    answer:
      'Infinium is a new-age Coimbatore developer known for its customer-centric approach, uncompromised quality from foundation to finishing, transparent engagement with customers and partners, exquisite design with natural light, ventilation and greenery, timely project delivery, and lifestyle-rich homes that offer real value for money.',
  },
  {
    question: 'What types of properties does Infinium offer?',
    answer:
      'Infinium specialises in residential living, with a strong focus on villas. Our portfolio includes 2, 3 & 4 BHK apartments and 3 & 4 BHK villas across Coimbatore.',
  },
  {
    question: "Where are Infinium's residential projects located?",
    answer:
      'All our projects are in Coimbatore: Infinium Altitude (2, 3 & 4 BHK apartments, Ganapathy), Infinium Central 16 (4 BHK villas, Ramanathapuram), Infinium Lotus Meadows (2 & 3 BHK apartments and 3 & 4 BHK villas, Saravanampatti), and the upcoming Infinium Harmony (3 BHK apartments and 3 & 4 BHK villas, off Avinashi Road, opposite Reeds World School).',
  },
  {
    question: 'What amenities are available in Infinium projects?',
    answer:
      'Our homes combine thoughtful space planning and smart, efficient layouts with carefully planned social spaces, green environments and recreational facilities, creating vibrant communities where you can connect, relax and live a balanced life. Amenities vary by project, so please check the project page or ask our team.',
  },
  {
    question: 'Can I visit the project site before booking?',
    answer:
      'Absolutely. Call us on +91-97870-10000 or 0422-3524400, message us on WhatsApp, or fill in the quick contact form, and our team will arrange a site visit. You can also visit our office at Olympus, Trichy Road, Ramanathapuram, Coimbatore - 641 045.',
  },
  {
    question: 'How can I know the price and booking process?',
    answer:
      'Pricing and availability differ by project and configuration. Reach out at sales@infiniumrealty.com or +91-97870-10000 and our team will share current prices, availability, payment details and the booking process for the project you are interested in.',
  },
];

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
      {/* Base text */}
      <span
        className="relative inline-block"
        style={{
          color: '#ffffff',
          textShadow:
            '0 1px 0 rgba(255,255,255,0.08), 0 8px 24px rgba(0,0,0,0.12)',
        }}
      >
        {children}
      </span>

      {/* Animated gold glass shine */}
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

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#292566] text-white">
      {/* Decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-32 h-72 w-72 rounded-full border border-[#c7955d]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-20 h-48 w-48 rounded-full border border-[#c7955d]/10"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-[58px]">
        {/* =====================================================
            TOP HEADER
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
            amount: 0.3,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.9,
            ease: 'easeInOut',
          }}
          className="grid grid-cols-1 gap-8 pt-12 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:pt-[48px]"
        >
          {/* LEFT — TITLE */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Eyebrow */}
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
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.65,
                ease: 'easeInOut',
              }}
              className="mb-4 flex items-center justify-center gap-3 lg:justify-start"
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

              <span className="text-[10px] font-semibold tracking-[0.3em] text-[#d2b28c] uppercase sm:text-[12px]">
                Frequently Asked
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
                className="h-px w-8 origin-left bg-[#c7955d] sm:w-12 lg:hidden"
              />
            </motion.div>

            {/* Heading */}
            <h2 className="max-w-[900px] text-[38px] leading-[1.06] font-normal tracking-[-0.035em] sm:text-[46px] lg:text-[50px] xl:text-[58px]">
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
                    delay: shouldReduceMotion ? 0 : 0.1,
                    ease: 'easeInOut',
                  }}
                  className="block"
                >
                  Frequently Asked
                </motion.span>
              </span>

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
                    delay: shouldReduceMotion ? 0 : 0.2,
                    ease: 'easeInOut',
                  }}
                  className="block"
                >
                  <GlassText duration={7}>
                    Questions
                  </GlassText>
                </motion.span>
              </span>
            </h2>

            {/* Gold underline */}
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
                duration: shouldReduceMotion ? 0 : 0.9,
                delay: shouldReduceMotion ? 0 : 0.35,
                ease: 'easeInOut',
              }}
              className="mt-5 h-px w-16 origin-center bg-gradient-to-r from-transparent via-[#bd8b55] to-transparent shadow-[0_0_12px_rgba(189,139,85,0.35)] sm:w-24"
            />
          </div>

          {/* RIGHT — DESCRIPTION */}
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
              amount: 0.4,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 0.25,
              ease: 'easeInOut',
            }}
            className="mx-auto max-w-[480px] text-center lg:ml-auto lg:pt-[52px] lg:text-left"
          >
            <p className="text-[11px] leading-[1.8] font-medium tracking-[0.075em] text-white/65 uppercase sm:text-[12px] lg:text-[12px]">
              Have questions about our homes, projects, locations,
              or buying process? Find the answers to help you make a
              confident decision.
            </p>
          </motion.div>
        </motion.div>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* ===================================================
              LEFT — CHARACTER
          ==================================================== */}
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
              amount: 0.2,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: 'easeInOut',
            }}
            className="relative min-h-[430px] sm:min-h-[520px] lg:min-h-[550px]"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -8, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute bottom-0 left-1/2 z-10 h-[470px] w-[390px] -translate-x-1/2 sm:h-[560px] sm:w-[450px] lg:h-[650px] lg:w-[530px]"
            >
              <Image
                src="/images/home/faq/mascot.webp"
                alt="Infinium Realty representative"
                fill
                priority
                className="object-contain object-bottom"
                sizes="(max-width: 640px) 390px, (max-width: 1024px) 450px, 530px"
              />
            </motion.div>
          </motion.div>

          {/* ===================================================
              RIGHT — FAQ
          ==================================================== */}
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
              duration: shouldReduceMotion ? 0 : 0.9,
              delay: shouldReduceMotion ? 0 : 0.15,
              ease: 'easeInOut',
            }}
            className="pb-14 lg:pt-[28px] lg:pb-[60px]"
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={faq.question}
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
                    amount: 0.4,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion
                      ? 0
                      : index * 0.06,
                    ease: 'easeInOut',
                  }}
                  className="border-b border-white/70"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-[19px] text-left transition-opacity duration-300 hover:opacity-80 sm:py-[21px] lg:py-[20px]"
                  >
                    <span className="text-[17px] leading-[1.4] font-normal tracking-[0.005em] text-white transition-colors duration-300 group-hover:text-[#e0c49f] sm:text-[18px] lg:text-[19px]">
                      {faq.question}
                    </span>

                    <motion.span
                      animate={{
                        rotate: isOpen ? 90 : 0,
                      }}
                      transition={{
                        duration: 0.35,
                        ease: 'easeInOut',
                      }}
                      className="flex h-6 w-6 shrink-0 items-center justify-center"
                    >
                      {isOpen ? (
                        <X
                          size={17}
                          strokeWidth={1.2}
                          className="text-[#d4ad7c]"
                        />
                      ) : (
                        <Plus
                          size={17}
                          strokeWidth={1.2}
                          className="text-white"
                        />
                      )}
                    </motion.span>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      gridTemplateRows: isOpen
                        ? '1fr'
                        : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{
                      duration: 0.4,
                      ease: 'easeInOut',
                    }}
                    className="grid"
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[600px] pr-10 pb-6 text-[13px] leading-[1.8] text-white/65 sm:text-[14px]">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}