"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type PromoOffer = {
  tagline: string;
  brand: string;
  subtitle: string;
  location: string;
  imageSrc: string;
  logoSrc?: string;
  href: string;
};

type PromoOverlayProps = {
  offers?: PromoOffer[];
  openDelayMs?: number;
  rotateIntervalMs?: number;
};

const defaultOffers: PromoOffer[] = [
  {
    tagline:
      "Spacious villas and apartments designed around light, greenery and open space.",
    brand: "Infinium Harmony",
    subtitle: "3 & 4 BHK villas and 3 BHK apartments.",
    location:
      "Off Avinashi Road, opp. Reeds World School, Coimbatore",
    imageSrc: "/images/home/overview/harmony.webp",
    href: "/projects/infinium-harmony",
  },
  {
    tagline:
      "Mediterranean-style luxury villas in the heart of the city.",
    brand: "Infinium Central 16",
    subtitle: "Premium 4 BHK villas.",
    location: "Ramanathapuram, Coimbatore",
    imageSrc: "/images/home/overview/central16.webp",
    href: "/projects/4bhk-villas-for-sale-coimbatore-central-16",
  },
];

export default function PromoOverlay({
  offers = defaultOffers,
  openDelayMs = 1500,
  rotateIntervalMs = 5000,
}: PromoOverlayProps) {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [animating, setAnimating] = useState(false);

  const currentOffer = offers[currentIndex];

  // Open popup after delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, openDelayMs);

    return () => clearTimeout(timer);
  }, [openDelayMs]);

  // Rotate offers
  useEffect(() => {
    if (!open || paused || offers.length <= 1) return;

    const timer = setInterval(() => {
      setAnimating(true);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % offers.length);

        setTimeout(() => {
          setAnimating(false);
        }, 80);
      }, 250);
    }, rotateIntervalMs);

    return () => clearInterval(timer);
  }, [
    open,
    paused,
    offers.length,
    rotateIntervalMs,
    currentIndex,
  ]);

  if (!currentOffer) return null;

  return (
    <div
      className="
        fixed
        bottom-3
        left-3
        z-50
        flex
        flex-col
        items-start
        sm:bottom-5
        sm:left-5
      "
    >
      <div
        className={`relative w-[190px] origin-bottom-left transition-all duration-300 ease-out sm:w-[210px] ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-95 opacity-0"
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
          className="
            absolute
            -right-2
            -top-2
            z-20
            flex
            h-6
            w-6
            items-center
            justify-center
            rounded-full
            bg-white
            text-red-600
            shadow-md
            ring-1
            ring-black/10
            transition
            hover:scale-110
          "
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Promo card */}
        <div
          className={`transition-all duration-250 ease-out ${
            animating
              ? "translate-x-4 scale-95 opacity-0"
              : "translate-x-0 scale-100 opacity-100"
          }`}
        >
          <Link
            href={currentOffer.href}
            className="
              block
              overflow-hidden
              rounded-lg
              bg-[#fbf8f2]
              text-center
              shadow-xl
              transition-transform
              duration-200
              hover:scale-[1.02]
            "
          >
            <div className="px-3 pb-3 pt-3">
              {/* Offer text */}
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#c18a45]">
                Offer Ongoing
              </p>

              {/* Image */}
              <div className="relative mx-auto mt-2 h-24 w-full">
                <Image
                  src={currentOffer.imageSrc}
                  alt={currentOffer.brand}
                  fill
                  className="object-contain"
                  sizes="210px"
                />
              </div>

              {/* Brand */}
              <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#1b4f9c]">
                {currentOffer.brand}
              </h3>

              {/* Subtitle */}
              <p className="mt-0.5 text-[10px] font-bold text-[#2a8a4a]">
                {currentOffer.subtitle}
              </p>

              {/* Location */}
              <div className="mt-2 flex items-center justify-center gap-1 text-[9px] font-semibold text-neutral-600">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3 shrink-0 text-red-500"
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
            {offers.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show offer ${index + 1}`}
                onClick={() => {
                  if (index === currentIndex) return;

                  setAnimating(true);

                  setTimeout(() => {
                    setCurrentIndex(index);

                    setTimeout(() => {
                      setAnimating(false);
                    }, 80);
                  }, 250);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-4 bg-[#c18a45]"
                    : "w-1.5 bg-white/80 ring-1 ring-black/10"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}