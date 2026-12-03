interface ProjectNeighbourhoodProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  locationLabel?: string;
  locationHref?: string;
}

export default function ProjectNeighbourhood({
  eyebrow = "THE NEIGHBOURHOOD",
  title = "Ganapathy, on Sathy\nRoad, Coimbatore",
  description = "A residential address on Sathy Road, with apartments in the Signature and Executive towers.",
  locationLabel = "COIMBATORE, TAMIL NADU",
  locationHref = "#",
}: ProjectNeighbourhoodProps) {
  return (
    <section className="w-full bg-[#eee8de] px-6 py-16 text-[#071a38] md:px-12 md:py-24 lg:px-[46px] lg:py-[82px]">
      <div className="mx-auto flex min-h-[430px] w-full max-w-[1520px] flex-col">

        {/* TOP / MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-[80px]">

          {/* LEFT */}
          <div>
            {eyebrow && (
              <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#071a38]/75 md:text-[9px]">
                {eyebrow}
              </p>
            )}

            {title && (
              <h2 className="mt-8 max-w-[720px] whitespace-pre-line text-[42px] font-light leading-[1.02] tracking-[-0.045em] sm:text-[50px] md:mt-9 md:text-[58px] lg:text-[62px]">
                {title}
              </h2>
            )}
          </div>

          {/* RIGHT */}
          {description && (
            <div className="md:pt-[43px]">
              <p className="max-w-[440px] text-[12px] font-light leading-[1.55] tracking-[0.005em] text-[#071a38]/90 md:text-[13px]">
                {description}
              </p>
            </div>
          )}
        </div>

        {/* BOTTOM */}
        <div className="mt-auto flex flex-col gap-7 pt-16 md:flex-row md:items-end md:justify-between md:pt-24">

          {/* LOCATION */}
          {locationLabel && (
            <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#071a38]/70 md:text-[9px]">
              {locationLabel}
            </p>
          )}

          {/* LOCATION LINK */}
          {locationHref && (
            <a
              href={locationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#071a38]/70 transition-colors duration-300 hover:text-[#071a38] md:text-[9px]"
            >
              VIEW PROJECT LOCATION ↗
            </a>
          )}
        </div>

      </div>
    </section>
  );
}
