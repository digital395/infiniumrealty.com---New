import Image from 'next/image';

interface ProjectBannerProps {
  project: {
    bannerImage: string;
    eyebrow?: string;
    title?: string;
    location?: string;
    visualLabel?: string;
    bhkText?: string;
  };
}

export default function ProjectBanner({ project }: ProjectBannerProps) {
  return (
    <section className="relative isolate h-[767px] w-full overflow-hidden bg-[#101a29] md:h-[750px]">
      {/* Background image */}
      <Image
        src={project.bannerImage}
        alt={project.title?.replace(/\n/g, ' ') || 'Project'}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[58%_center] md:object-center"
      />

      {/* Overall readability overlay */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/15" />

      {/* Bottom gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#071426]/90 via-[#071426]/40 to-transparent"
      />

      {/* Content container */}
      <div className="absolute inset-0 mx-auto w-full max-w-[1520px] px-6 md:px-12 lg:px-[46px]">
        {/* Main title */}
        <div className="absolute top-[43%] right-6 left-6 -translate-y-1/2 md:top-[59%] md:right-auto md:left-12 md:max-w-[820px] lg:left-[46px]">
          {project.eyebrow && (
            <p className="mb-5 text-[9px] font-medium tracking-[0.22em] text-white/80 uppercase md:mb-7 md:text-[10px]">
              {project.eyebrow}
            </p>
          )}

          {project.title && (
            <h1 className="max-w-[850px] text-[48px] leading-[0.96] font-light tracking-[-0.045em] whitespace-pre-line text-white sm:text-[58px] md:text-[76px] lg:text-[82px]">
              {project.title}
            </h1>
          )}
        </div>

        {/* Bottom information */}
        <div className="absolute right-6 bottom-7 left-6 flex flex-col gap-6 md:right-12 md:bottom-[42px] md:left-12 md:flex-row md:items-end md:justify-between lg:right-[46px] lg:left-[46px]">
          {/* Location / visual label */}
          <div className="flex flex-col gap-3">
            {project.location && (
              <p className="text-[8px] font-medium tracking-[0.22em] text-white/80 uppercase md:text-[9px]">
                {project.location}
              </p>
            )}

            {project.visualLabel && (
              <p className="text-[8px] font-medium tracking-[0.22em] text-white/50 uppercase md:text-[9px]">
                {project.visualLabel}
              </p>
            )}
          </div>

          {/* BHK */}
          {project.bhkText && (
            <p className="max-w-[280px] text-[13px] leading-[1.4] font-light tracking-[0.02em] text-white md:max-w-none md:text-right md:text-[14px]">
              {project.bhkText}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
