'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { PromoOffer } from '@/types/promo';
import { promoOffers } from '@/data/promoOffers';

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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  const currentOffer = offers[currentIndex];

  // Fade out, swap the offer, fade back in
  const switchTo = useCallback((next: number) => {
    setAnimating(true);

    window.setTimeout(() => {
      setCurrentIndex(next);

      window.setTimeout(() => {
        setAnimating(false);
      }, 80);
    }, 250);
  }, []);

  // Open after delay
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), openDelayMs);
    return () => clearTimeout(timer);
  }, [openDelayMs]);

  // Auto-rotate
  useEffect(() => {
    if (!open || paused || offers.length <= 1) return;

    const timer = setInterval(
      () => switchTo((currentIndex + 1) % offers.length),
      rotateIntervalMs,
    );

    return () => clearInterval(timer);
  }, [
    open,
    paused,
    offers.length,
    rotateIntervalMs,
    currentIndex,
    switchTo,
  ]);

  if (!currentOffer) return null;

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
          onClick={() => setOpen(false)}
          aria-label="Close promotion"
          className="absolute -right-1.5 -top-1.5 z-20 flex size-5.5 items-center justify-center rounded-full border border-white/40 bg-background/80 text-brand-navy shadow-md backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-brand-gold hover:bg-brand-gold hover:text-background focus:outline-none focus:ring-2 focus:ring-brand-gold/30 sm:-right-2 sm:-top-2 sm:size-6"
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
            className="group relative block overflow-hidden rounded-lg border border-white/40 bg-background/75 text-center shadow-lg shadow-brand-navy/10 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold/50 hover:bg-background/85 hover:shadow-xl hover:shadow-brand-navy/15"
          >
            {/* Glass highlight */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-brand-gold/5" />

            {/* Inner border */}
            <div className="pointer-events-none absolute inset-[3px] rounded-[5px] border border-white/25" />

            {/* Top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-brand-gold/60" />

            <div className="relative px-2.5 pb-2.5 pt-2.5 sm:px-3 sm:pb-3 sm:pt-3">
              {/* Offer label */}
              <p className="font-secondary text-[8px] font-bold uppercase tracking-[0.14em] text-brand-gold sm:text-[9px]">
                Offer Ongoing
              </p>

              {/* Brand image */}
              <div className="relative mx-auto mt-1.5 h-17 w-full sm:mt-2 sm:h-20">
                <Image
                  src={currentOffer.imageSrc}
                  alt={currentOffer.brand}
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="192px"
                />
              </div>

              {/* Brand */}
              <h3 className="mt-0.5 font-primary text-base leading-tight text-brand-navy sm:text-lg">
                {currentOffer.brand}
              </h3>

              {/* Subtitle */}
              <p className="mt-0.5 font-secondary text-[9px] font-semibold leading-tight text-brand-blue sm:text-[10px]">
                {currentOffer.subtitle}
              </p>

              {/* Location */}
              <div className="mt-2 flex items-center justify-center gap-1 font-secondary text-[8px] font-medium leading-tight text-text-secondary sm:text-[9px]">
                <svg
                  viewBox="0 0 24 24"
                  className="size-2.5 shrink-0 text-brand-gold sm:size-3"
                  fill="currentColor"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>

                <span className="truncate">{currentOffer.location}</span>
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
                onClick={() =>
                  index !== currentIndex && switchTo(index)
                }
                className={`h-1 rounded-full transition-all duration-300 sm:h-1.5 ${
                  index === currentIndex
                    ? 'w-3.5 bg-brand-gold sm:w-4'
                    : 'w-1 bg-border/70 hover:bg-brand-gold/60 sm:w-1.5'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
