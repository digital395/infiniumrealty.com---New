
"use client";

import { Marquee } from "@/components/ui/marquee";
import TestimonialCard from "./TestimonialCard";

type Item = {
  id: string;
  name: string;
  location: string;
  quote: string;
  avatar?: string;
};

export default function TestimonialsSection({
  label,
  heading,
  items,
}: {
  label: string;
  heading: string[];
  items: Item[];
}) {
  if (!items.length) return null;

  const firstRow = items.filter((_, i) => i % 2 === 0);
  const secondRow = items.filter((_, i) => i % 2 !== 0);

  const repeatItems = (data: Item[]) =>
    [...data, ...data, ...data, ...data];

  const columns = [
    { data: repeatItems(firstRow), reverse: false, duration: "[--duration:25s]" },
    { data: repeatItems(secondRow.length ? secondRow : firstRow), reverse: true, duration: "[--duration:30s]" },
    { data: repeatItems(firstRow), reverse: true, duration: "[--duration:28s]" },
    { data: repeatItems(secondRow.length ? secondRow : firstRow), reverse: false, duration: "[--duration:32s]" },
  ];

  return (
    <section className="overflow-hidden bg-[#f4ebe4] px-4 pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="mx-auto max-w-7xl">

          <p className="mb-3 flex items-center gap-3 text-[11px] uppercase tracking-widest text-[#1b2150]">
            <span className="h-px w-5 bg-[#1b2150]" />
            {label} 
          </p>

          <h2 className="font-serif text-3xl leading-tight text-[#1b2150] sm:text-4xl lg:text-5xl">
            {heading.map((line, index) => (
              <span key={index} className="block">
                {line}
              </span>
            ))}
          </h2>
        <div className="relative mt-12 flex h-[550px] w-full items-center justify-center overflow-hidden [perspective:500px]">

          <div
            className="flex flex-row items-center justify-center gap-4"
            style={{
              transform:
                "translateX(-140px) translateY(0px) translateZ(-60px) rotateX(12deg) rotateY(-6deg) rotateZ(8deg)",
              transformOrigin: "center center",
            }}
          >
            {columns.map((column, index) => (
              <Marquee
                key={index}
                vertical
                reverse={column.reverse}
                pauseOnHover
                className={`${column.duration} [--gap:1rem]`}
              >
                {column.data.map((item, itemIndex) => (
                  <TestimonialCard
                    key={`${index}-${item.id}-${itemIndex}`}
                    {...item}
                  />
                ))}
              </Marquee>
            ))}
          </div>

          {/* Gradient overlays */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-1/4 bg-gradient-to-b from-[#f4ebe4] to-transparent" />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-[#f4ebe4] to-transparent" />

          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 bg-gradient-to-r from-[#f4ebe4] to-transparent" />

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/4 bg-gradient-to-l from-[#f4ebe4] to-transparent" />

        </div>
      </div>
    </section>
  );
}
