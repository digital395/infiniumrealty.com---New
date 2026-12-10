'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useId, useState } from 'react';
import { footerData, type FooterLink } from '@/data/footer';

const ease = [0.22, 1, 0.36, 1] as const;

const staggerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function FooterAnchor({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(href);
  const isWeb = /^https?:\/\//i.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        target={isWeb ? '_blank' : undefined}
        rel={isWeb ? 'noopener noreferrer' : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Link with a gold dot that grows and an underline that sweeps in. */
function SweepLink({ item }: { item: FooterLink }) {
  return (
    <FooterAnchor
      href={item.href}
      className="group/link relative inline-flex items-center gap-2 py-0.5 text-[12px] leading-[1.45] text-[#c7c9d4] transition-colors duration-300 hover:text-[#f1deaa] lg:text-[12.5px]"
    >
      <span
        aria-hidden="true"
        className="h-1 w-1 shrink-0 rounded-full bg-[#c9a96e]/60 transition-all duration-300 group-hover/link:scale-[2] group-hover/link:bg-[#e2c98e]"
      />
      <span className="relative">
        {item.label}
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#e2c98e] transition-transform duration-300 ease-out group-hover/link:scale-x-100"
        />
      </span>
    </FooterAnchor>
  );
}

/** Social button that gently follows the cursor (magnetic effect). */
function MagneticSocial({
  href,
  name,
  icon,
  disabled,
}: {
  href: string;
  name: string;
  icon: string;
  disabled: boolean;
}) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      style={{ x, y }}
      onMouseMove={(e) => {
        if (disabled) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.9 }}
      className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/[0.03] text-[#e8e5df] backdrop-blur transition-colors duration-300 hover:border-[#e2c98e] hover:text-[#171d4b]"
    >
      {/* gold fill rising from the bottom on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full bg-[#e2c98e] transition-transform duration-300 ease-out group-hover:translate-y-0"
      />
      <span className="relative">
        <SocialIcon name={icon} />
      </span>
    </motion.a>
  );
}

function SocialIcon({ name }: { name: string }) {
  const common = { className: 'h-[18px] w-[18px]', fill: 'currentColor' };

  switch (name) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M14.2 8.2h2V5.1c-.35-.04-1.55-.15-2.95-.15-2.92 0-4.92 1.78-4.92 5.04v2.81H5.1v3.47h3.23v8.7h3.96v-8.7h3.1l.49-3.47h-3.59V10.3c0-1 .27-1.68 1.91-1.68Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M5.2 8.2H2V21h3.2V8.2ZM3.6 3A1.9 1.9 0 1 0 3.6 6.8 1.9 1.9 0 0 0 3.6 3ZM21 13.65c0-3.85-2.05-5.65-4.78-5.65-2.2 0-3.18 1.21-3.73 2.06V8.2H9.3V21h3.19v-6.34c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.92 2.07 3.4V21H21v-7.35Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M21.58 7.19a2.98 2.98 0 0 0-2.1-2.1C17.63 4.6 12 4.6 12 4.6s-5.63 0-7.48.49a2.98 2.98 0 0 0-2.1 2.1c-.5 1.85-.5 5.71-.5 5.71s0 3.86.5 5.71a2.98 2.98 0 0 0 2.1 2.1c1.85.49 7.48.49 7.48.49s5.63 0 7.48-.49a2.98 2.98 0 0 0 2.1-2.1c.5-1.85.5-5.71.5-5.71s0-3.86-.5-5.71ZM10.1 16.3V9.5l5.9 3.4-5.9 3.4Z" />
        </svg>
      );
    case 'x':
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2H21.5l-7.11 8.13L22.75 22h-6.605l-5.17-6.76L5.06 22H1.8l7.604-8.69L1.25 2H8.02l4.673 6.18L18.244 2Zm-1.15 17.85h1.805L6.98 4.03H5.043L17.094 19.85Z" />
        </svg>
      );
    default:
      return null;
  }
}

function Chevron({ open }: { open: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.35, ease }}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </motion.svg>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const reduce = useReducedMotion() ?? false;
  const uid = useId();

  const [open, setOpen] = useState(false);
  const [activeRow, setActiveRow] = useState(0);

  // Cursor spotlight
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(226,201,142,0.11), transparent 70%)`;

  const initial = reduce ? false : 'hidden';
  const reveal = reduce ? undefined : 'visible';

  const rows = footerData.seoRows;
  const current = rows[activeRow] ?? rows[0];

  return (
    <footer
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="relative isolate overflow-hidden bg-[#171d4b] text-white"
    >
      {/* Background image + overlay */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={footerData.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#111735]/80" />
      </div>
{/* Animated background particles + blobs */}
<div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
>
  {/* Soft blobs */}
  {!reduce && (
    <>
      <motion.div
        className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#c9a96e]/10 blur-3xl"
        animate={{
          x: [0, 90, -30, 0],
          y: [0, 50, 110, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 18,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-[#6d7bc7]/10 blur-3xl"
        animate={{
          x: [0, -80, 30, 0],
          y: [0, -70, 60, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 22,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute bottom-[-120px] left-1/3 h-80 w-80 rounded-full bg-[#e2c98e]/[0.07] blur-3xl"
        animate={{
          x: [0, -70, 80, 0],
          y: [0, -60, -20, 0],
          scale: [1, 1.12, 0.92, 1],
        }}
        transition={{
          duration: 20,
          ease: 'easeInOut',
          repeat: Infinity,
        }}
      />
    </>
  )}

  {/* Floating particles */}
  <div className="absolute inset-0">
    {Array.from({ length: 32 }).map((_, i) => {
      const size = 1 + (i % 3) * 0.7;
      const left = (i * 37) % 100;
      const top = (i * 61) % 100;
      const duration = 10 + (i % 7) * 2;
      const delay = -(i % 9) * 1.2;

      return (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#e2c98e]"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            opacity: 0.18 + (i % 4) * 0.06,
            boxShadow: '0 0 8px rgba(226,201,142,0.35)',
          }}
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -35 - (i % 5) * 10, 0],
                  x: [0, (i % 2 === 0 ? 1 : -1) * (15 + (i % 4) * 8), 0],
                  opacity: [
                    0.12 + (i % 3) * 0.04,
                    0.35,
                    0.12 + (i % 3) * 0.04,
                  ],
                }
          }
          transition={{
            duration,
            delay,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      );
    })}
  </div>                                            
</div>
      /{/* Cursor-following gold glow */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        />
      )}

      {/* Top gold light-line with travelling shimmer */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px overflow-hidden bg-[#c9a96e]/25"
      >
        {!reduce && (
          <motion.span
            className="absolute inset-y-0 w-1/3 bg-[linear-gradient(90deg,transparent,#f1deaa,transparent)]"
            initial={{ left: '-33%' }}
            animate={{ left: '100%' }}
            transition={{ duration: 4.5, ease: 'linear', repeat: Infinity, repeatDelay: 1.5 }}
          />
        )}
      </div>

      <div className="mx-auto max-w-360 px-4 py-6 sm:px-6 lg:px-[3.5%] lg:py-8">
        {/* Header: logo + back to top */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.25 }}
          className="flex items-center justify-between gap-4"
        >
          <motion.div variants={itemVariants}>
            <Link href="/" className="inline-flex shrink-0">
              <Image
                src={footerData.logo.src}
                alt={footerData.logo.alt}
                width={160}
                height={65}
                sizes="(max-width: 640px) 120px, (max-width: 768px) 145px, 160px"
                className="h-auto w-28 object-contain transition-opacity duration-300 hover:opacity-80 sm:w-32 md:w-36"
              />
            </Link>
          </motion.div>

          <motion.button
            variants={itemVariants}
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
            }
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-[10.5px] font-medium tracking-[0.1em] text-[#d0d0d5] uppercase transition-colors duration-300 hover:border-[#e2c98e] hover:text-[#e2c98e]"
          >
            Back to top
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </motion.button>
        </motion.div>

        {/* Divider that draws itself */}
        <motion.div
          initial={reduce ? false : { scaleX: 0, opacity: 0 }}
          whileInView={reduce ? undefined : { scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          style={{ transformOrigin: 'left' }}
          className="mt-5 h-px w-full bg-[linear-gradient(90deg,#c9a96e,rgba(255,255,255,0.18)_40%,transparent)]"
        />

        {/* Explore: tabbed link directory */}
        <section aria-label="Explore" className="mt-5">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={`${uid}-panel`}
            className="group mx-auto flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-[#aeb1c0] uppercase transition-colors duration-300 hover:text-[#e2c98e]"
          >
            <span className="h-px w-8 bg-current opacity-40 transition-all duration-300 group-hover:w-12" />
            {open ? 'Hide directory' : 'Explore all links'}
            <Chevron open={open} />
            <span className="h-px w-8 bg-current opacity-40 transition-all duration-300 group-hover:w-12" />
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={`${uid}-panel`}
                key="panel"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={reduce ? undefined : { opacity: 1, height: 'auto' }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease }}
                className="overflow-hidden"
              >
                {/* Tabs */}
                <div
                  role="tablist"
                  aria-label="Link categories"
                  className="mt-5 flex flex-wrap justify-center gap-1.5 sm:gap-2"
                >
                  {rows.map((row, i) => {
                    const active = i === activeRow;
                    return (
                      <button
                        key={row.title}
                        role="tab"
                        type="button"
                        id={`${uid}-tab-${i}`}
                        aria-selected={active}
                        aria-controls={`${uid}-tabpanel`}
                        onClick={() => setActiveRow(i)}
                        className={`relative rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 ${
                          active
                            ? 'text-[#171d4b]'
                            : 'text-[#c7c9d4] hover:text-[#e2c98e]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId={`${uid}-pill`}
                            transition={{ duration: 0.4, ease }}
                            className="absolute inset-0 rounded-full bg-[#e2c98e]"
                          />
                        )}
                        <span className="relative">{row.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active row */}
                <div
                  id={`${uid}-tabpanel`}
                  role="tabpanel"
                  aria-labelledby={`${uid}-tab-${activeRow}`}
                  className="mt-6"
                >
                  <AnimatePresence mode="wait">
                    <motion.nav
                      key={current.title}
                      aria-label={current.title}
                      variants={staggerVariants}
                      initial={reduce ? false : 'hidden'}
                      animate={reduce ? undefined : 'visible'}
                      exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.2 } }}
                      className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-5"
                    >
                      {current.columns.map((column) => (
                        <motion.div
                          key={column.title}
                          variants={itemVariants}
                          className="min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition-colors duration-300 hover:border-[#c9a96e]/40 hover:bg-white/[0.045]"
                        >
                          <h4 className="mb-3 text-[12px] leading-snug font-medium tracking-[0.06em] text-brand-gold uppercase sm:text-[12.5px]">
                            {column.title}
                          </h4>
                          <ul className="space-y-1">
                            {column.items.map((item) => (
                              <li key={item.label}>
                                <SweepLink item={item} />
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </motion.nav>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Contact + Social */}
        <motion.div
          variants={staggerVariants}
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8"
        >
          <motion.div variants={itemVariants}>
            <h3 className="mb-3 flex items-center gap-3 text-[14px] font-medium tracking-[0.08em] text-[#e2c98e] uppercase sm:text-[15px]">
              {footerData.contact.title}
              <span className="h-px flex-1 bg-gradient-to-r from-[#c9a96e]/50 to-transparent" />
            </h3>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {footerData.contact.details.map((detail, index) => (
                <FooterAnchor
                  key={`${detail.label}-${index}`}
                  href={detail.href}
                  className="group block rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c9a96e]/50 hover:bg-white/[0.06]"
                >
                  <span className="block text-[10px] tracking-[0.1em] text-[#aeb1c0] uppercase">
                    {detail.label}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] break-words text-[#e0e0e6] transition-colors duration-300 group-hover:text-[#f1deaa] sm:text-[13px]">
                    {detail.value}
                  </span>
                </FooterAnchor>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3 lg:items-end"
          >
            <span className="text-[10.5px] tracking-[0.14em] text-[#aeb1c0] uppercase">
              Follow us
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {footerData.socialLinks.map((social) => (
                <MagneticSocial
                  key={social.name}
                  {...social}
                  disabled={reduce}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={initial}
          whileInView={reveal}
          viewport={{ once: true, amount: 0.3 }}
          variants={itemVariants}
          className="mt-7 border-t border-white/15 pt-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p className="text-[10px] tracking-[0.06em] text-[#a3a6b4] sm:text-[10.5px]">
              {footerData.copyright}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {footerData.policies.map((item) => (
                <FooterAnchor
                  key={item.label}
                  href={item.href}
                  className="relative text-[10px] text-[#a3a6b4] transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#e2c98e] after:transition-transform after:duration-300 hover:text-[#e2c98e] hover:after:scale-x-100 sm:text-[11px]"
                >
                  {item.label}
                </FooterAnchor>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
