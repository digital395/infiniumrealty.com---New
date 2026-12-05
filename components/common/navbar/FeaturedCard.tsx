import Image from 'next/image';
import type { navbarData } from '@/data/navbar';
import ArrowIcon from './ArrowIcon';
import SmartLink from './SmartLink';

type Project = (typeof navbarData.featuredProjects)[number];

export default function FeaturedCard({
  project,
  onClose,
  size,
}: {
  project: Project;
  onClose: () => void;
  size: 'lg' | 'sm';
}) {
  const large = size === 'lg';

  return (
    <SmartLink
      href={project.href}
      onClick={onClose}
      className="group relative block overflow-hidden bg-[#0e2347]"
    >
      <div className={`relative ${large ? 'aspect-[4/3.4]' : 'aspect-[4/3.2]'}`}>
        <Image
          src={project.image}
          alt={project.label}
          fill
          sizes="(max-width: 1024px) 70vw, 20vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1c3a]/90 via-[#0b1c3a]/15 to-transparent" />

        <div
          className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 ${large ? 'p-6' : 'p-3'}`}
        >
          <div className="min-w-0">
            <h3
              className={`truncate font-semibold text-white ${large ? 'text-[26px] xl:text-[30px]' : 'text-[16px]'}`}
            >
              {project.label}
            </h3>
            <p
              className={`mt-0.5 truncate text-white/75 ${large ? 'text-[15px]' : 'text-[12px] leading-snug'}`}
            >
              {project.location}
            </p>
          </div>

          <span
            className={`bg-brand-gold flex shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1 ${
              large ? 'h-11 w-11' : 'h-8 w-8'
            }`}
          >
            <ArrowIcon />
          </span>
        </div>
      </div>
    </SmartLink>
  );
}
