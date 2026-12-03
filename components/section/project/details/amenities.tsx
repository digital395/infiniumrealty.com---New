import Image from "next/image";

export interface ProjectAmenity {
  title: string;
}

export interface ProjectAmenitiesProps {
  eyebrow?: string;
  title?: string;
  image: string;
  imageAlt?: string;
  visualLabel?: string;
  amenities: ProjectAmenity[];
}

export default function ProjectAmenities({
  eyebrow = "LIFESTYLE & AMENITIES",
  title = "More room for life.",
  image,
  imageAlt = "Project amenities",
  visualLabel = "OFFICIAL PROJECT VISUAL",
  amenities,
}: ProjectAmenitiesProps) {
  return (
    <section className="w-full bg-update px-6 py-16 text-[#071a38] md:px-12 md:py-24 lg:px-[46px] lg:py-[86px]">
      <div className="mx-auto w-full max-w-[1520px]">

        {/* HEADER */}
        <div className="relative">

          {/* Eyebrow */}
          {eyebrow && (
            <p className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#071a38]/75 md:absolute md:left-0 md:top-2 md:text-[9px]">
              {eyebrow}
            </p>
          )}

          {/* Title */}
          {title && (
            <h2 className="text-center text-[42px] font-light leading-[1] tracking-[-0.045em] sm:text-[50px] md:text-[58px] lg:text-[62px]">
              {title}
            </h2>
          )}
        </div>

        {/* IMAGE */}
        <div className="mt-12 md:mt-16">

          <div className="relative aspect-[2.75/1] w-full overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Image label */}
          {visualLabel && (
            <p className="mt-3 text-[8px] font-medium uppercase tracking-[0.18em] text-[#071a38]/70 md:text-[9px]">
              {visualLabel}
            </p>
          )}
        </div>

        {/* AMENITIES */}
        {amenities.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:mt-9 md:grid-cols-2 lg:grid-cols-3">
            {amenities.map((amenity, index) => (
              <div
                key={`${amenity.title}-${index}`}
                className="border-t border-[#071a38]/15 py-4 md:px-0 md:py-[15px] lg:pr-6"
              >
                <div className="grid grid-cols-[40px_1fr] items-start gap-0">

                  {/* Number */}
                  <span className="text-[8px] font-medium tracking-[0.08em] text-[#071a38]/45 md:text-[9px]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Amenity */}
                  <p className="text-[14px] font-light leading-[1.35] tracking-[-0.01em] text-[#071a38] md:text-[15px]">
                    {amenity.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
