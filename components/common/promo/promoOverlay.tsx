'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { PromoOffer } from '@/types/promo';
import { promoOffers } from '@/data/promo';

type PromoOverlayProps = {
  offers?: PromoOffer[];
  openDelayMs?: number;
  rotateIntervalMs?: number;
};

export default function PromoOverlay({
  offers = promoOffers,
  openDelayMs = 1500,
  rotateIntervalMs = 5000,
}: PromoOverlayProps) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  const currentOffer = offers[currentIndex];

  // Fade out → change offer → fade in
  const switchTo = useCallback((next: number) => {
    setAnimating(true);

    window.setTimeout(() => {
      setCurrentIndex(next);

      window.setTimeout(() => {
        setAnimating(false);
      }, 80);
    }, 250);
  }, []);

  // Open after initial delay
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, openDelayMs);

    return () => window.clearTimeout(timer);
  }, [openDelayMs]);

  // Auto rotate
  useEffect(() => {
    if (
      !open ||
      collapsed ||
      paused ||
      offers.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      // Last offer reached → collapse
      if (currentIndex === offers.length - 1) {
        window.clearInterval(timer);

        window.setTimeout(() => {
          setOpen(false);
          setCollapsed(true);
        }, 300);

        return;
      }

      switchTo(currentIndex + 1);
    }, rotateIntervalMs);

    return () => window.clearInterval(timer);
  }, [
    open,
    collapsed,
    paused,
    offers.length,
    rotateIntervalMs,
    currentIndex,
    switchTo,
  ]);

  if (!currentOffer) return null;

  /*
   * Collapsed launcher
   */
if (collapsed) {
  return (
    <button
      type="button"
      onClick={() => {
        setCollapsed(false);
        setOpen(true);
        setCurrentIndex(0);
      }}
      aria-label="View ongoing offers"
      className="group fixed bottom-4 left-4 z-50 sm:bottom-5 sm:left-5"
    >
      {/* Ambient glow */}
      <span className="absolute inset-0 rounded-2xl bg-brand-gold/20 blur-md transition-all duration-500 group-hover:bg-brand-gold/40 group-hover:blur-lg" />

      {/* Outer rotating accent */}
      <span className="absolute -inset-1 rounded-2xl border border-brand-gold/20 transition-transform duration-700 group-hover:rotate-6" />

      {/* Main badge */}
      <span className="relative flex size-14 items-center justify-center overflow-hidden rounded-2xl border border-brand-gold/50 bg-background/95 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 group-hover:scale-110 group-hover:border-brand-gold group-hover:bg-brand-gold sm:size-16">
        {/* Shine */}
        <span className="absolute -left-10 top-0 h-full w-8 -skew-x-12 bg-white/20 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

        {/* Live indicator */}
        <span className="absolute right-2 top-2 flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-gold opacity-60 group-hover:bg-background" />
          <span className="relative inline-flex size-2 rounded-full bg-brand-gold group-hover:bg-background" />
        </span>

        <span className="relative flex flex-col items-center justify-center leading-none">
          <span className="text-[7px] font-black tracking-[0.22em] text-brand-gold transition-colors duration-300 group-hover:text-background sm:text-[8px]">
            ONGOING
          </span>

          <span className="mt-1 text-[10px] font-black tracking-tight text-brand-navy transition-colors duration-300 group-hover:text-background sm:text-[11px]">
            OFFERS
          </span>

          <span className="mt-1.5 flex items-center gap-1 text-[6px] font-semibold uppercase tracking-wider text-brand-navy/50 transition-colors duration-300 group-hover:text-background/70">
            <span>Tap</span>
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

  /*
   * Expanded promo
   */
  return (
    <div className="fixed bottom-3 left-3 z-50 flex flex-col items-start sm:bottom-5 sm:left-5">
      <div
        className={`relative w-40 origin-bottom-left transition-all duration-300 ease-out sm:w-48 ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none translate-y-3 scale-95 opacity-0'
        }`}
        role="dialog"
        aria-label="Promotion"
        aria-hidden={!open}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setCollapsed(true);
          }}
          aria-label="Minimize promotion"
          className="bg-background/80 text-brand-navy hover:border-brand-gold hover:bg-brand-gold hover:text-background focus:ring-brand-gold/30 absolute -top-1.5 -right-1.5 z-20 flex size-5.5 items-center justify-center rounded-full border border-white/40 shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 focus:ring-2 focus:outline-none sm:-top-2 sm:-right-2 sm:size-6"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-3 sm:size-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Promo card */}
        <div
          className={`transition-all duration-250 ease-out ${
            animating
              ? 'translate-x-3 scale-95 opacity-0'
              : 'translate-x-0 scale-100 opacity-100'
          }`}
        >
          <Link
            href={currentOffer.href}
            className="group bg-background/75 shadow-brand-navy/10 hover:border-brand-gold/50 hover:bg-background/85 hover:shadow-brand-navy/15 relative block overflow-hidden rounded-lg border border-white/40 text-center shadow-lg backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
          >
            {/* Glass highlight */}
            <div className="to-brand-gold/5 pointer-events-none absolute inset-0 bg-linear-to-br from-white/30 via-transparent" />

            {/* Inner border */}
            <div className="pointer-events-none absolute inset-0.75 rounded-[5px] border border-white/25" />

            {/* Top accent */}
            <div className="bg-brand-gold/60 absolute inset-x-0 top-0 h-px" />

            <div className="relative px-2.5 pt-2.5 pb-2.5 sm:px-3 sm:pt-3 sm:pb-3">
              <p className="font-secondary text-brand-gold text-[8px] font-bold tracking-[0.14em] uppercase sm:text-[9px]">
                Offer Ongoing
              </p>

              <div className="relative mx-auto mt-1.5 h-17 w-full sm:mt-2 sm:h-20">
                <Image
                  src={currentOffer.imageSrc}
                  alt={currentOffer.brand}
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="192px"
                />
              </div>

              <h3 className="text-brand-navy mt-0.5 text-base leading-tight sm:text-lg">
                {currentOffer.brand}
              </h3>

              <p className="font-secondary text-brand-blue mt-0.5 text-[9px] leading-tight font-semibold sm:text-[10px]">
                {currentOffer.subtitle}
              </p>

              <div className="font-secondary text-text-secondary mt-2 flex items-center justify-center gap-1 text-[8px] leading-tight font-medium sm:text-[9px]">
                <svg
                  viewBox="0 0 24 24"
                  className="text-brand-gold size-2.5 shrink-0 sm:size-3"
                  fill="currentColor"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>

                <span className="truncate">
                  {currentOffer.location}
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Rotation dots */}
        {offers.length > 1 && (
          <div className="mt-1.5 flex justify-start gap-1 pl-0.5 sm:mt-2 sm:gap-1.5 sm:pl-1">
            {offers.map((offer, index) => (
              <button
                key={offer.brand}
                type="button"
                aria-label={`Show offer ${index + 1}`}
                onClick={() => {
                  if (index !== currentIndex) {
                    switchTo(index);
                  }
                }}
                className={`h-1 rounded-full transition-all duration-300 sm:h-1.5 ${
                  index === currentIndex
                    ? 'bg-brand-gold w-3.5 sm:w-4'
                    : 'bg-border/70 hover:bg-brand-gold/60 w-1 sm:w-1.5'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}