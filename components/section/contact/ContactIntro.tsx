import { contactContent } from "@/data/contact";

export default function ContactIntro() {
  const { label, heading, subheading } = contactContent.intro;

  return (
    <section className="bg-[#f4ebe4] px-6 pb-10 pt-14 md:px-10 md:pb-14 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#1b2150]">
          {label}
        </p>

        <h2 className="mt-6 font-sans text-3xl font-medium leading-tight tracking-wide text-[#1b2150] sm:text-4xl md:text-5xl">
          {heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-6 text-xs text-[#1b2150] md:text-sm">{subheading}</p>
      </div>
    </section>
  );
}