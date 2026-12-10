'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import PropertyHeroSlide, { type PropertySlideData } from './property';

type HeroSlide =
  | {
      type: 'video';
      src: string;
    }
  | {
      type: 'banner';
      desktopSrc?: string;
      mobileSrc?: string;
      alt?: string;
    }
  | PropertySlideData;

type HeroCarouselProps = {
  slides: HeroSlide[];
  interval?: number;
};

export default function HeroCarousel({
  slides,
  interval = 5000,
}: HeroCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Swipe / drag tracking
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const mouseStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  const [isDesktop, setIsDesktop] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  /*
   * ============================================================
   * DESKTOP DETECTION
   * ============================================================
   */

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');

    const update = () => {
      setIsDesktop(mediaQuery.matches);
    };

    update();

    mediaQuery.addEventListener('change', update);

    return () => {
      mediaQuery.removeEventListener('change', update);
    };
  }, []);

  /*
   * ============================================================
   * FILTER VIDEO ON MOBILE
   * ============================================================
   */

  const visibleSlides = isDesktop
    ? slides
    : slides.filter((slide) => slide.type !== 'video');

  /*
   * ============================================================
   * KEEP ACTIVE INDEX VALID
   * ============================================================
   */

  useEffect(() => {
    if (activeIndex >= visibleSlides.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, visibleSlides.length]);

  /*
   * ============================================================
   * LOAD HERO WHEN NEAR VIEWPORT
   * ============================================================
   */

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    if (!isDesktop) {
      setShouldLoad(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '300px',
      },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [isDesktop]);

  /*
   * ============================================================
   * ACTIVE SLIDE
   * ============================================================
   */

  const activeSlide = visibleSlides[activeIndex];

  /*
   * ============================================================
   * VIDEO
   * ============================================================
   */

  useEffect(() => {
    if (!shouldLoad || !isDesktop) return;

    if (activeSlide?.type !== 'video') {
      return;
    }

    const video = videoRef.current;

    if (!video) return;

    const playVideo = async () => {
      try {
        await video.play();
      } catch {
        // Autoplay may be blocked by the browser.
      }
    };

    playVideo();

    return () => {
      video.pause();
    };
  }, [activeIndex, shouldLoad, isDesktop, activeSlide?.type]);

  /*
   * ============================================================
   * NEXT
   * ============================================================
   */

  const nextSlide = useCallback(() => {
    setActiveIndex((current) => {
      if (visibleSlides.length === 0) return 0;

      return (current + 1) % visibleSlides.length;
    });
  }, [visibleSlides.length]);

  /*
   * ============================================================
   * PREVIOUS
   * ============================================================
   */

  const previousSlide = useCallback(() => {
    setActiveIndex((current) => {
      if (visibleSlides.length === 0) return 0;

      return (
        (current - 1 + visibleSlides.length) %
        visibleSlides.length
      );
    });
  }, [visibleSlides.length]);

  /*
   * ============================================================
   * TOUCH SWIPE
   *
   * Works on phone/tablet.
   * Vertical scrolling is preserved.
   * Only a horizontal swipe changes slides.
   * ============================================================
   */

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (visibleSlides.length <= 1) return;

    const touch = event.touches[0];

    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (
      visibleSlides.length <= 1 ||
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    // Ignore mostly-vertical gestures so page scrolling still works.
    if (Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    // Minimum swipe distance.
    const swipeThreshold = 50;

    if (Math.abs(deltaX) < swipeThreshold) {
      return;
    }

    if (deltaX < 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  };

  /*
   * ============================================================
   * MOUSE DRAG
   *
   * Allows manual dragging on desktop.
   * ============================================================
   */

  const handleMouseDown = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (visibleSlides.length <= 1) return;

    mouseStartX.current = event.clientX;
    isDragging.current = true;
  };

  const handleMouseUp = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (
      visibleSlides.length <= 1 ||
      mouseStartX.current === null ||
      !isDragging.current
    ) {
      return;
    }

    const deltaX = event.clientX - mouseStartX.current;

    mouseStartX.current = null;
    isDragging.current = false;

    const dragThreshold = 50;

    if (Math.abs(deltaX) < dragThreshold) {
      return;
    }

    if (deltaX < 0) {
      nextSlide();
    } else {
      previousSlide();
    }
  };

  const handleMouseLeave = () => {
    mouseStartX.current = null;
    isDragging.current = false;
  };

  /*
   * ============================================================
   * AUTO SLIDE
   *
   * Video:
   *   NEVER auto advances.
   *
   * Property:
   *   NEVER auto advances.
   *
   * Banner:
   *   Auto advances.
   * ============================================================
   */

  useEffect(() => {
    if (!shouldLoad || visibleSlides.length <= 1) {
      return;
    }

    if (activeSlide?.type === 'video') {
      return;
    }

    const timer = window.setTimeout(() => {
      nextSlide();
    }, interval);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    shouldLoad,
    activeIndex,
    interval,
    nextSlide,
    visibleSlides.length,
    activeSlide?.type,
  ]);

  /*
   * ============================================================
   * EMPTY STATE
   * ============================================================
   */

  if (!visibleSlides.length || !activeSlide) {
    return null;
  }

  return (
    <section
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      className="relative isolate mx-auto aspect-[400/767] w-full overflow-hidden bg-black lg:aspect-[1520/750]"
    >
      {/* ========================================================
          VIDEO
          Desktop ONLY
          ======================================================== */}

      {isDesktop &&
        shouldLoad &&
        activeSlide.type === 'video' && (
          <video
            ref={videoRef}
            key={activeSlide.src}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
            controls={false}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            aria-hidden="true"
          >
            <source src={activeSlide.src} type="video/mp4" />
          </video>
        )}

      {/* ========================================================
          BANNER
          Desktop + Mobile
          ======================================================== */}

      {activeSlide.type === 'banner' && (
        <picture className="absolute inset-0 block h-full w-full">
          {activeSlide.mobileSrc && (
            <source
              media="(max-width: 1023px)"
              srcSet={activeSlide.mobileSrc}
            />
          )}

          {activeSlide.desktopSrc && (
            <source
              media="(min-width: 1024px)"
              srcSet={activeSlide.desktopSrc}
            />
          )}

          {(activeSlide.mobileSrc || activeSlide.desktopSrc) && (
            <img
              src={activeSlide.mobileSrc || activeSlide.desktopSrc}
              alt={activeSlide.alt || ''}
              className="h-full w-full object-cover"
            />
          )}
        </picture>
      )}

      {/* ========================================================
          PROPERTY
          ======================================================== */}

      {activeSlide.type === 'property' && (
        <PropertyHeroSlide
          slides={visibleSlides}
          active={activeIndex}
          slideMs={interval}
        />
      )}

      {/* ========================================================
          OVERLAY
          ======================================================== */}

      <div className="pointer-events-none absolute inset-0 bg-black/20" />

      {/* ========================================================
          BOTTOM INDICATORS
          Clickable on desktop + phone
          ======================================================== */}

      {visibleSlides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-2">
          {visibleSlides.map((slide, index) => {
            let key: string;

            if (slide.type === 'video') {
              key = `video-${slide.src}`;
            } else if (slide.type === 'banner') {
              key = `banner-${slide.desktopSrc || ''}-${slide.mobileSrc || ''}`;
            } else {
              key = `property-${slide.buildingImage}`;
            }

            return (
              <button
                key={key}
                type="button"
                onClick={(event) => {
                  // Prevent the click from being interpreted as
                  // part of a drag gesture.
                  event.stopPropagation();
                  setActiveIndex(index);
                }}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === activeIndex}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/50'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}