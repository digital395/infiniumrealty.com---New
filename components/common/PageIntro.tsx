type Props = { label: string; heading: string[]; subtext?: string };

export default function PageIntro({ label, heading, subtext }: Props) {
  return (
    <section className="bg-[#f4ebe4] px-4 pb-8 pt-12 md:pb-12 md:pt-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 text-[11px] uppercase tracking-widest text-[#1b2150]">{label}</p>
        <h2 className="font-serif text-4xl leading-tight text-[#1b2150] sm:text-5xl lg:text-6xl">
          {heading.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        {subtext && <p className="mt-6 text-sm text-[#1b2150]">{subtext}</p>}
      </div>
    </section>
  );
}