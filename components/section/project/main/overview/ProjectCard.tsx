'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

import type { Project } from './projectcollection';

const ease = [0.22, 1, 0.36, 1] as const;

interface ProjectCardProps {
  project: Project;
  index: number;
  discoverLabel: string;
  shouldReduceMotion: boolean | null;
}

export default function ProjectCard({
  project,
  index,
  discoverLabel,
  shouldReduceMotion,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 45 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.85,
        delay: shouldReduceMotion ? 0 : index * 0.09,
        ease,
      }}
      className="group"
    >
      <Link
        href={project.href}
        className="block"
        aria-label={project.title}
      >
        <motion.div
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -6,
                  transition: { duration: 0.45, ease },
                }
          }
          className="relative aspect-[1.48/1] overflow-hidden bg-[#ddd3ca] shadow-[0_8px_30px_rgba(23,29,75,0.06)] transition-shadow duration-700 group-hover:shadow-[0_30px_80px_rgba(23,29,75,0.14)]"
        >
          <motion.div
            className="absolute inset-0"
            initial={
              shouldReduceMotion ? false : { scale: 1.03 }
            }
            whileInView={
              shouldReduceMotion ? undefined : { scale: 1 }
            }
            whileHover={
              shouldReduceMotion ? undefined : { scale: 1.065 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 46vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Shine */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-[120%] z-10 w-[70%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
            whileHover={
              shouldReduceMotion
                ? undefined
                : { x: '320%' }
            }
            transition={{ duration: 0.9, ease }}
          />

          {/* Overlay */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-brand-navy/[0.02]"
            whileHover={{
              backgroundColor: 'rgba(23,29,75,0.12)',
            }}
            transition={{ duration: 0.5 }}
          />

          {/* Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease }}
            className="border-brand-gold/80 pointer-events-none absolute inset-5 border sm:inset-6"
          />

          {/* Property Type */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: -14, scale: 0.96 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.15 + index * 0.08,
              ease,
            }}
            className="bg-background/95 absolute top-5 left-5 px-4 py-2.5 backdrop-blur-md sm:top-6 sm:left-6"
          >
            <div className="flex items-center gap-2.5">
              <span className="bg-brand-gold h-[6px] w-[6px] rounded-full" />

              <span className="font-secondary text-brand-navy text-[9px] font-medium tracking-[0.14em] uppercase sm:text-[10px]">
                {project.propertyType}
              </span>
            </div>
          </motion.div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="bg-background text-brand-navy absolute right-5 bottom-5 flex h-11 w-11 items-center justify-center rounded-full shadow-lg sm:right-6 sm:bottom-6"
          >
            <span className="text-brand-gold text-[17px]">
              →
            </span>
          </motion.div>
        </motion.div>
      </Link>

      {/* Content */}
      <div className="pt-5 sm:pt-6 lg:pt-7">
        <div className="flex items-center gap-3">
          <span className="bg-brand-gold h-px w-5" />

          <p className="font-secondary text-[9px] font-medium tracking-[0.14em] text-[#737681] uppercase sm:text-[10px]">
            {project.location}
          </p>
        </div>

        <Link
          href={project.href}
          className="inline-block"
        >
          <motion.h3
            whileHover={
              shouldReduceMotion ? undefined : { x: 4 }
            }
            transition={{ duration: 0.3, ease }}
            className="font-primary text-brand-navy mt-2.5 text-[32px] leading-[1] font-normal tracking-[-0.7px] sm:text-[36px] lg:text-[40px] xl:text-[44px]"
          >
            {project.title}
          </motion.h3>
        </Link>

        <p className="font-secondary mt-3 text-[10px] font-medium tracking-[0.08em] text-[#5e6470] uppercase sm:text-[11px] lg:text-[12px]">
          {project.specification}
        </p>

        <Link
          href={project.href}
          className="group/link font-secondary text-brand-navy mt-5 inline-flex items-center gap-3 text-[9px] font-medium tracking-[0.15em] uppercase sm:mt-8 sm:text-[10px]"
        >
          <span className="relative">
            {discoverLabel}

            <span className="bg-brand-gold absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-400 group-hover/link:scale-x-100" />
          </span>

          <span className="text-brand-gold text-[16px] transition-transform duration-300 group-hover/link:translate-x-1.5">
            →
          </span>
        </Link>
      </div>
    </motion.article>
  );
}