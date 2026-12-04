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
        className={`relative w-47.5 origin-bottom-left transition-all duration-300 ease-out sm:w-52.5 ${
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
          className="absolute -right-2 -top-2 z-20 flex size-6.5 items-center justify-center rounded-full border border-border bg-background text-brand-navy shadow-md shadow-brand-navy/15 transition-all duration-200 hover:scale-110 hover:border-brand-gold hover:bg-brand-gold hover:text-background focus:outline-none focus:ring-2 focus:ring-brand-gold/30"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-3.5"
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
              ? 'translate-x-4 scale-95 opacity-0'
              : 'translate-x-0 scale-100 opacity-100'
          }`}
        >
          <Link
            href={currentOffer.href}
            className="group relative block overflow-hidden rounded-md border border-border bg-background text-center shadow-lg shadow-brand-navy/15 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-gold/60 hover:shadow-xl hover:shadow-brand-navy/20"
          >
            {/* Premium inner frame */}
            <div className="pointer-events-none absolute inset-1 rounded-[3px] border border-brand-gold/15" />

            {/* Subtle top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-brand-gold/50" />

            <div className="relative px-3 pb-3 pt-3.5">
              {/* Offer label */}
              <p className="font-secondary text-[10px] font-bold uppercase tracking-[0.16em] text-brand-gold">
                Offer Ongoing
              </p>

              {/* Brand image */}
              <div className="relative mx-auto mt-2 h-24 w-full">
                <Image
                  src={currentOffer.imageSrc}
                  alt={currentOffer.brand}
                  fill
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  sizes="210px"
                />
              </div>

              {/* Brand */}
              <h3 className="mt-1 font-primary text-lg leading-tight text-brand-navy">
                {currentOffer.brand}
              </h3>

              {/* Subtitle */}
              <p className="mt-0.5 font-secondary text-[10px] font-semibold text-brand-blue">
                {currentOffer.subtitle}
              </p>

              {/* Location */}
              <div className="mt-2.5 flex items-center justify-center gap-1 font-secondary text-[9px] font-medium text-text-secondary">
                <svg
                  viewBox="0 0 24 24"
                  className="size-3 shrink-0 text-brand-gold"
                  fill="currentColor"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>

                <span>{currentOffer.location}</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Rotation dots */}
        {offers.length > 1 && (
          <div className="mt-2 flex justify-start gap-1.5 pl-1">
            {offers.map((offer, index) => (
              <button
                key={offer.brand}
                type="button"
                aria-label={`Show offer ${index + 1}`}
                onClick={() =>
                  index !== currentIndex && switchTo(index)
                }
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-4 bg-brand-gold'
                    : 'w-1.5 bg-border hover:bg-brand-gold/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
