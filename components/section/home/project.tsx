'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';



const projects = [
  // ───────── ONGOING (6) ─────────
  {
    id: 1,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM ALTITUDE',
    tagline: 'Rise Above.Live Elevated.',
    description: 'Premium 2, 3, 3.5 & 4 BHK Apartments',
    location: 'Ganapathy – On Sathy Road',
    amenities: '50+ Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/altitude.webp',
    brochure: '/brochure/altitude.pdf',
    link: '/projects/infinium-altitude-apartments',
  },
  {
    id: 2,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM LOTUS MEADOWS',
    tagline: 'Life & Serenity in Full Bloom.',
    description: '2 & 3 BHK Apartments',
    location: 'Saravanampatti',
    amenities: '50+ Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/lotusmeadows.webp',
    brochure: '/brochure/lotusmeadows.pdf',
    link: '/projects/infinium-lotus-meadows',
  },
  {
    id: 3,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM CENTRAL 16',
    tagline: 'A Privilege Called Home.',
    description: '4 BHK Luxury Villas',
    location: 'Ramanathapuram',
    amenities: null,
    status: 'ONGOING',
    image: '/images/home/overview/central16.webp',
    brochure: '/brochure/central16.pdf',
    link: '/projects/4bhk-villas-for-sale-coimbatore-central-16',
  },
  {
    id: 4,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM LOTUS MEADOWS VILLAS',
    tagline: 'Life & Serenity in Full Bloom.',
    description: '3 & 4 BHK Villas',
    location: 'Saravanampatti',
    amenities: '50+ Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/lotusmeadowsvilla.webp',
    brochure: '/brochure/lotusmeadows.pdf',
    link: '/projects/infinium-lotus-meadows',
  },
  {
    id: 5,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM HARMONY VILLAS',
    tagline: 'Where Life Finds Its Own Rhythm.',
    description: '3 & 4 BHK Villas',
    location: 'Off Avinashi Road, opp. Reeds World School',
    amenities: '50 Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/harmony.webp',
    brochure: '/brochure/harmony.pdf',
    link: '/projects/infinium-harmony',
  },
  {
    id: 6,
    category: 'ONGOING PROJECTS',
    name: 'INFINIUM HARMONY APARTMENTS',
    tagline: 'Where Life Finds Its Own Rhythm.',
    description: '3 BHK Apartments',
    location: 'Off Avinashi Road, opp. Reeds World School',
    amenities: '50 Lifestyle Amenities',
    status: 'ONGOING',
    image: '/images/home/overview/humming.webp',
    brochure: '/brochure/harmony.pdf',
    link: '/projects/infinium-harmony',
  },

  // ───────── COMPLETED (2) ─────────
  {
    id: 7,
    category: 'COMPLETED PROJECTS',
    name: 'INFINIUM CRIMSON CREST',
    tagline: 'A Legacy of Elevated Living.',
    description: '2 & 3 BHK Apartments',
    location: 'Peelamedu, Coimbatore',
    amenities: '40+ Lifestyle Amenities',
    status: 'COMPLETED',
    image: '/images/home/overview/crimson.webp',
    brochure: '/brochure/crimson.pdf',
    link: '/projects/crimson-crest-2-3bhk-apartments-peelamedu-coimbatore',
  },
  {
    id: 8,
    category: 'COMPLETED PROJECTS',
    name: 'INFINIUM SKY 9',
    tagline: 'A Higher Way of Living. A Lasting Legacy.',
    description: '2 & 3 BHK Apartments',
    location: 'Goldwins, Coimbatore',
    amenities: '35 Lifestyle Amenities',
    status: 'COMPLETED',
    image: '/images/home/overview/sky9.webp',
    brochure: '/brochure/sky-9.pdf',
    link: '/projects/infinium-sky-9-luxury-2-3bhk-apartments-coimbatore',
  },
];

const categories = [
  'ALL PROJECTS',
  ...Array.from(
    new Set(projects.map((project) => project.category)),
  ).filter((category) => category !== 'COMPLETED PROJECTS'),
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState('ALL PROJECTS');

  const [activeIndex, setActiveIndex] = useState(0);

  const filteredProjects =
    activeCategory === 'ALL PROJECTS'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory,
        );

  const currentProject = filteredProjects[activeIndex];

  const previousProject = () => {
    setActiveIndex((prev) =>
      prev === 0 ? filteredProjects.length - 1 : prev - 1,
    );
  };

  const nextProject = () => {
    setActiveIndex((prev) =>
      prev === filteredProjects.length - 1 ? 0 : prev + 1,
    );
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  if (!currentProject) return null;

  const progress =
    ((activeIndex + 1) / filteredProjects.length) * 100;

  return (
    <section className="w-full overflow-hidden bg-white px-3 py-10 sm:px-5 sm:py-12 lg:px-8 lg:py-16">

      {/* =====================================================
          MAIN CONTAINER
      ====================================================== */}

      <div
        className="
          relative mx-auto w-full max-w-[1500px]
          overflow-hidden
          rounded-[18px]
          border border-[#27344b]/15
          bg-white
          shadow-[0_25px_80px_-35px_rgba(39,52,75,0.32)]
          sm:rounded-[22px]
          lg:rounded-[28px]
        "
      >

        {/* =====================================================
            PREMIUM OUTER FRAME
        ====================================================== */}

        <div className="pointer-events-none absolute inset-[1px] rounded-[17px] border border-[#bb8753]/10 sm:rounded-[21px] lg:rounded-[27px]" />

        <div className="relative px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-12 xl:px-12">

          {/* =====================================================
              HEADER
          ====================================================== */}

          <div className="flex flex-col justify-between gap-6 border-b border-[#27344b]/15 pb-6 sm:gap-8 lg:pb-8 md:flex-row md:items-end">

            <div className="max-w-[700px]">

              {/* Eyebrow */}

              <div className="mb-4 flex items-center gap-3">

                <span className="relative flex items-center">
                  <span className="h-px w-10 bg-[#bb8753]" />
                  <span className="absolute left-0 h-[5px] w-[5px] rounded-full bg-[#bb8753]" />
                </span>

                <p className="font-primary text-[10px] font-medium tracking-[0.2em] text-[#27344b] uppercase sm:text-xs">
                  Our Projects
                </p>

                <span className="h-px w-5 bg-[#27344b]/20" />

              </div>

              {/* Heading */}

              <h2
                className="
                  font-primary
                  text-[28px]
                  leading-[1.12]
                  tracking-[-0.8px]
                  text-[#27344b]
                  min-[400px]:text-[31px]
                  sm:text-[38px]
                  md:text-[42px]
                  lg:text-[49px]
                "
              >
                A Legacy in
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>

                <span className="relative inline-block text-[#bb8753]">
                  Every Landmark.

                  <span className="absolute -bottom-1 left-0 h-px w-[42%] bg-[#bb8753]/50]" />
                </span>
              </h2>

            </div>

            {/* Description */}

            <div className="relative max-w-[390px] pb-1 pl-4">

              <span className="absolute top-0 bottom-0 left-0 w-px bg-[#bb8753]/50" />

              <p className="font-primary text-[10px] leading-[1.9] tracking-[0.09em] text-[#27344b]/70 sm:text-xs">
                EXPLORE A DISTINCT COLLECTION OF PREMIUM APARTMENTS
                AND VILLAS, CRAFTED FOR ELEVATED LIVING ACROSS
                COIMBATORE.
              </p>

            </div>

          </div>

          {/* =====================================================
              CATEGORY TABS
          ====================================================== */}

          <div className="scrollbar-hide mt-6 flex w-full gap-2 overflow-x-auto pb-2 sm:mt-7">

            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`
                    group relative min-h-[44px] shrink-0
                    overflow-hidden
                    px-5
                    text-[9px]
                    font-medium
                    tracking-[0.08em]
                    whitespace-nowrap
                    transition-all
                    duration-300
                    sm:min-h-[48px]
                    sm:flex-1
                    sm:px-3
                    sm:text-[10px]
                    lg:text-[11px]

                    ${
                      isActive
                        ? `
                          border border-[#27344b]
                          bg-[#27344b]
                          text-white
                          shadow-[0_8px_24px_-12px_rgba(39,52,75,0.7)]
                        `
                        : `
                          border border-[#27344b]/15
                          bg-white
                          text-[#27344b]
                          hover:border-[#bb8753]/60
                          hover:text-[#bb8753]
                          hover:shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)]
                        `
                    }
                  `}
                >

                  {/* Gold top accent */}

                  <span
                    className={`
                      absolute top-0 right-0 left-0 h-[2px]
                      origin-left
                      transition-transform duration-300
                      ${
                        isActive
                          ? 'scale-x-100 bg-[#bb8753]'
                          : 'scale-x-0 bg-[#bb8753] group-hover:scale-x-100'
                      }
                    `}
                  />

                  {category}

                  {/* Active bottom indicator */}

                  {isActive && (
                    <span className="absolute right-3 bottom-0 left-3 h-[2px] bg-[#bb8753]" />
                  )}

                </button>
              );
            })}

          </div>

          {/* =====================================================
              PROJECT SHOWCASE
          ====================================================== */}

          <div
            className="
              group/showcase
              relative mt-3
              min-h-[500px]
              w-full
              overflow-hidden
              rounded-[12px]
              border border-[#27344b]/20
              bg-[#27344b]
              shadow-[0_30px_70px_-30px_rgba(39,52,75,0.55)]
              sm:aspect-[16/8]
              sm:min-h-0
              md:aspect-[16/7]
              lg:aspect-[16/6]
              xl:aspect-[16/5.5]
            "
          >

            {/* Inner frame */}

            <div className="pointer-events-none absolute inset-2 z-10 rounded-[8px] border border-white/15" />

            {/* Image */}

            <Image
              key={currentProject.image}
              src={currentProject.image}
              alt={currentProject.name}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1500px"
              className="
                object-cover
                transition-transform
                duration-[1200ms]
                ease-out
                group-hover/showcase:scale-[1.035]
              "
            />

            {/* Image Overlay */}

            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-[#27344b]/95
                via-[#27344b]/20
                to-transparent
                sm:from-[#27344b]/75
                sm:via-[#27344b]/5
                lg:bg-gradient-to-r
                lg:from-[#27344b]/20
                lg:via-transparent
                lg:to-[#27344b]/60
              "
            />

            {/* Subtle gold wash */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#bb8753]/10 via-transparent to-transparent" />

            {/* =================================================
                STATUS BADGE
            ================================================== */}

            <div className="absolute top-5 left-5 z-20 sm:top-6 sm:left-6">

              <span
                className={`
                  inline-flex
                  items-center
                  gap-2
                  border
                  px-3.5
                  py-2.5
                  text-[8px]
                  font-medium
                  tracking-[0.16em]
                  uppercase
                  shadow-[0_8px_25px_-10px_rgba(0,0,0,0.4)]
                  backdrop-blur-md
                  sm:text-[9px]

                  ${
                    currentProject.status === 'SOLD OUT'
                      ? 'border-white/50 bg-white text-[#27344b]'
                      : currentProject.status === 'UPCOMING'
                        ? 'border-white/20 bg-[#27344b]/95 text-white'
                        : 'border-[#bb8753]/60 bg-[#bb8753]/95 text-white'
                  }
                `}
              >

                {currentProject.status === 'ONGOING' && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                )}

                {currentProject.status}

              </span>

            </div>

            {/* =================================================
                PROJECT DETAILS CARD
            ================================================== */}

            <div
              className="
                absolute right-3 bottom-3 left-3
                z-20
                rounded-[10px]
                border border-white/20
                bg-[#27344b]/92
                p-4
                text-white
                shadow-[0_25px_70px_-20px_rgba(0,0,0,0.65)]
                backdrop-blur-xl

                sm:right-5
                sm:bottom-5
                sm:left-auto
                sm:w-[min(450px,53%)]
                sm:p-5

                md:right-6
                md:bottom-6
                md:p-6

                lg:w-[40%]
                lg:max-w-[520px]
              "
            >

              {/* Gold corner accent */}

              <span className="absolute top-0 right-0 h-[2px] w-16 bg-[#bb8753]" />

              <span className="absolute top-0 right-0 h-10 w-px bg-[#bb8753]/50" />

              {/* Small Project Label */}

              <div className="mb-2.5 flex items-center gap-2">

                <span className="h-px w-7 bg-[#bb8753]" />

                <span className="text-[8px] font-medium tracking-[0.2em] text-white/55 uppercase">
                  Featured Project
                </span>

              </div>

              {/* Project Name */}

              <h3 className="font-primary text-[22px] leading-[1.05] tracking-[-0.3px] text-white sm:text-[26px] md:text-[29px] lg:text-[31px]">
                {currentProject.name}
              </h3>

              {/* Gold Divider */}

              <div className="mt-3 flex items-center gap-2">

                <div className="h-px w-12 bg-[#bb8753]" />

                <div className="h-1 w-1 rounded-full bg-[#bb8753]" />

              </div>

              {/* Tagline */}

              <p className="mt-3 font-primary text-[13px] leading-relaxed text-white/90 sm:text-sm md:text-base">
                {currentProject.tagline}
              </p>

              {/* Description */}

              <p className="mt-1 font-primary text-[10px] leading-relaxed tracking-wide text-white/60 sm:text-[11px] md:text-xs">
                {currentProject.description}
              </p>

              {/* Features */}

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-b border-white/10 py-3.5 text-[10px] text-white/80 sm:text-[11px] md:text-xs">

                {/* Location */}

                <span className="flex items-center gap-1.5">

                  <MapPin
                    size={13}
                    className="shrink-0 text-[#bb8753]"
                  />

                  {currentProject.location}

                </span>

                {/* Amenities */}

                {currentProject.amenities && (
                  <>
                    <span className="h-3 w-px bg-white/20" />

                    <span className="text-white/65">
                      {currentProject.amenities}
                    </span>
                  </>
                )}

              </div>

              {/* =================================================
                  ACTION BUTTONS
              ================================================== */}

              <div className="mt-4 grid grid-cols-2 gap-2.5">

                {/* Brochure */}

                <a
                  href={currentProject.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group/button
                    flex min-h-[42px]
                    items-center
                    justify-center
                    gap-1.5
                    border
                    border-[#bb8753]
                    bg-transparent
                    px-2
                    text-center
                    text-[9px]
                    font-medium
                    tracking-wide
                    text-white
                    uppercase
                    transition-all
                    duration-300
                    hover:bg-[#bb8753]
                    hover:shadow-[0_10px_25px_-12px_rgba(187,135,83,0.8)]
                    sm:text-[10px]
                  "
                >
                  View Brochure

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                  />
                </a>

                {/* Explore */}

                <a
                  href={currentProject.link}
                  className="
                    group/button
                    flex min-h-[42px]
                    items-center
                    justify-center
                    gap-1.5
                    border
                    border-[#bb8753]
                    bg-[#bb8753]
                    px-2
                    text-center
                    text-[9px]
                    font-medium
                    tracking-wide
                    text-white
                    uppercase
                    transition-all
                    duration-300
                    hover:border-white
                    hover:bg-white
                    hover:text-[#27344b]
                    hover:shadow-[0_10px_25px_-12px_rgba(255,255,255,0.5)]
                    sm:text-[10px]
                  "
                >
                  Explore Project

                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                  />
                </a>

              </div>

            </div>

          </div>

          {/* =====================================================
              BOTTOM NAVIGATION
          ====================================================== */}

          <div className="mt-6 flex flex-col gap-5 sm:mt-7 sm:flex-row sm:items-center sm:justify-between">

            {/* =================================================
                PROGRESS
            ================================================== */}

            <div className="order-2 flex w-full items-center gap-3 sm:order-1 sm:max-w-[65%] sm:flex-1">

              <span className="font-primary text-[9px] font-medium tracking-[0.1em] text-[#27344b]">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>

              <div className="relative h-[2px] flex-1 overflow-hidden bg-[#27344b]/12">

                <div
                  className="
                    absolute top-0 left-0 h-full
                    bg-[#bb8753]
                    shadow-[0_0_12px_rgba(187,135,83,0.5)]
                    transition-all duration-500
                  "
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <span className="font-primary text-[9px] tracking-[0.1em] text-[#27344b]/45">
                {String(filteredProjects.length).padStart(2, '0')}
              </span>

            </div>

            {/* =================================================
                CONTROLS
            ================================================== */}

            <div className="order-1 flex items-center justify-between gap-3 sm:order-2 sm:justify-end">

              <div className="flex items-center gap-2">

                {/* Previous */}

                <button
                  onClick={previousProject}
                  aria-label="Previous project"
                  className="
                    group
                    flex h-10 w-10
                    items-center justify-center
                    border border-[#27344b]/15
                    bg-white
                    text-[#27344b]
                    shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)]
                    transition-all
                    duration-300
                    hover:border-[#27344b]
                    hover:bg-[#27344b]
                    hover:text-white
                    hover:shadow-[0_10px_25px_-12px_rgba(39,52,75,0.7)]
                  "
                >
                  <ChevronLeft
                    size={19}
                    className="transition-transform duration-300 group-hover:-translate-x-0.5"
                  />
                </button>

                {/* Counter */}

                <div
                  className="
                    flex h-10 min-w-[48px]
                    items-center justify-center
                    border border-[#27344b]/15
                    bg-white
                    px-2
                    font-primary
                    text-sm
                    font-medium
                    tracking-wide
                    text-[#27344b]
                    shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)]
                  "
                >
                  {String(activeIndex + 1).padStart(2, '0')}
                </div>

                {/* Next */}

                <button
                  onClick={nextProject}
                  aria-label="Next project"
                  className="
                    group
                    flex h-10 w-10
                    items-center justify-center
                    border border-[#27344b]/15
                    bg-white
                    text-[#27344b]
                    shadow-[0_8px_20px_-15px_rgba(39,52,75,0.5)]
                    transition-all
                    duration-300
                    hover:border-[#27344b]
                    hover:bg-[#27344b]
                    hover:text-white
                    hover:shadow-[0_10px_25px_-12px_rgba(39,52,75,0.7)]
                  "
                >
                  <ChevronRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </button>

              </div>

              {/* View All */}

              <a
                href="/projects"
                className="
                  group
                  relative
                  flex min-h-10
                  items-center
                  justify-center
                  gap-1.5
                  overflow-hidden
                  border border-[#bb8753]
                  bg-[#bb8753]
                  px-4
                  text-[9px]
                  font-medium
                  tracking-[0.08em] 
                  text-white
                  uppercase
                  shadow-[0_10px_25px_-15px_rgba(187,135,83,0.8)]
                  transition-all
                  duration-300
                  hover:border-[#27344b]
                  hover:bg-[#27344b]
                  hover:shadow-[0_10px_25px_-12px_rgba(39,52,75,0.7)]
                  sm:px-5
                  sm:text-[10px]
                "
              >

                <span className="relative z-10">
                  View All Projects
                </span>

                <ArrowUpRight
                  size={14}
                  className="
                    relative z-10
                    transition-transform
                    duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />

                {/* Gold highlight */}

                <span className="absolute top-0 right-0 h-px w-8 bg-white/60" />

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}