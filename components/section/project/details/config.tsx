import Image from "next/image";

export interface ProjectHome {
  type: string;
  area: string;
}

export interface ProjectHomesProps {
  eyebrow?: string;
  title?: string;
  image: string;
  imageAlt?: string;
  homes: ProjectHome[];
  brochureLabel?: string;
  brochureHref?: string;
}

export default function ProjectHomes({
  eyebrow = "THE HOMES",
  title = "A home, considered.",
  image,
  imageAlt = "Project residences",
  homes,
  brochureLabel = "DOWNLOAD PROJECT BROCHURE ↗",
  brochureHref = "#",
}: ProjectHomesProps) {
  return (
    <section className="w-full bg-[#0d1c35] px-6 py-16 text-[#f4f1ea] md:px-12 md:py-24 lg:px-[46px] lg:py-[86px]">
      <div className="mx-auto grid w-full max-w-[1520px] grid-cols-1 gap-12 md:grid-cols-[0.95fr_1.05fr] md:items-center md:gap-16 lg:gap-[72px]">

        {/* IMAGE */}
        <div className="relative aspect-[1.48/1] w-full overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="flex h-full flex-col">

          {/* Eyebrow */}
          {eyebrow && (
            <p className="text-[8px] font-medium uppercase tracking-[0.22em] text-white/60 md:text-[9px]">
              {eyebrow}
            </p>
          )}

          {/* Title */}
          {title && (
            <h2 className="mt-7 text-[42px] font-light leading-[1.02] tracking-[-0.045em] text-white sm:text-[48px] md:mt-8 md:text-[54px] lg:text-[58px]">
              {title}
            </h2>
          )}

          {/* Table */}
          <div className="mt-10 md:mt-12">

            {/* Table heading */}
            <div className="grid grid-cols-[1fr_1fr] border-b border-white/20 pb-5">
              <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/60 md:text-[9px]">
                HOME TYPE
              </p>

              <p className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/60 md:text-[9px]">
                SUPER BUILT-UP AREA
              </p>
            </div>

            {/* Rows */}
            {homes.map((home, index) => (
              <div
                key={`${home.type}-${index}`}
                className="grid grid-cols-[1fr_1fr] border-b border-white/15 py-5 md:py-[17px]"
              >
                <p className="text-[11px] font-light tracking-[0.01em] text-white/90 md:text-[12px]">
                  {home.type}
                </p>

                <p className="text-[11px] font-light tracking-[0.01em] text-white/90 md:text-[12px]">
                  {home.area}
                </p>
              </div>
            ))}
          </div>

          {/* Brochure */}
          <div className="mt-10 md:mt-auto md:pt-16">
            <a
              href={brochureHref}
              className="inline-flex items-center text-[8px] font-medium uppercase tracking-[0.2em] text-white/75 transition-colors duration-300 hover:text-white md:text-[9px]"
            >
              {brochureLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
