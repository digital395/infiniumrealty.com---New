import type { LegalBlock, LegalDoc } from '@/types/legal';
import { groupSections, slugify } from '@/lib/legal';
import { LegalToc } from './legaltoc';
import { RichText } from './richtext';

function Block({
  block,
  sectionLevel,
}: {
  block: LegalBlock;
  sectionLevel: number;
}) {
  if (block.type === 'paragraph') {
    return (
      <p className="mt-4 text-[15px] leading-7 text-foreground/80 sm:text-base sm:leading-8">
        <RichText text={block.text} />
      </p>
    );
  }

  if (block.type === 'list') {
    return (
      <ul className="mt-4 space-y-3">
        {block.items.map((item, i) => (
          <li
            key={i}
            className="flex gap-3 text-[15px] leading-7 text-foreground/80 sm:text-base sm:leading-8"
          >
            <span className="mt-3 size-1.5 shrink-0 rounded-full bg-brand-gold" />
            <span className="min-w-0">
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }

  const depth = block.level - sectionLevel;
  if (depth <= 1) {
    return (
      <h3
        id={slugify(block.text)}
        className="mt-10 scroll-mt-28 font-primary text-xl text-brand-navy sm:text-2xl"
      >
        {block.text}
      </h3>
    );
  }
  return (
    <h4 className="mt-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-brand-navy">
      <span className="h-px w-5 shrink-0 bg-brand-gold" />
      {block.text}
    </h4>
  );
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { intro, sections, sectionLevel } = groupSections(doc.blocks);

  return (
    <main className="bg-background font-secondary text-foreground">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-navy text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-brand-gold/15 blur-3xl sm:size-96" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-72 rounded-full bg-brand-blue/20 blur-3xl" />

        <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 lg:px-12 lg:pb-20 lg:pt-44">
          <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-brand-gold">
            <span className="h-px w-8 bg-brand-gold" />
            Legal
          </p>
          <h1 className="font-primary text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            {doc.title}
          </h1>
          {doc.lastUpdated && (
            <p className="mt-5 text-sm text-white/70 sm:text-base">
              Last updated: {doc.lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto grid max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:py-20 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-24">
        <aside>
          <LegalToc
            items={sections.map(({ id, number, label, subs }) => ({
              id,
              number,
              label,
              subs,
            }))}
          />
        </aside>

        <article className="min-w-0 max-w-3xl">
          {intro.length > 0 && (
            <div className="mb-10 border-l-2 border-brand-gold pl-5 sm:pl-6">
              {intro.map((b, i) => (
                <div key={i} className="[&>p]:mt-0 [&:not(:first-child)>p]:mt-4">
                  <Block block={b} sectionLevel={sectionLevel} />
                </div>
              ))}
            </div>
          )}

          {sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              className="scroll-mt-28 border-t border-border py-8 first:border-t-0 first:pt-0 sm:py-10"
            >
              <span className="font-primary text-sm text-brand-gold">
                {s.number}
              </span>
              <h2 className="mt-2 font-primary text-2xl leading-tight text-brand-navy sm:text-3xl">
                {s.label}
              </h2>
              <div className="[&>*:first-child]:mt-5">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} sectionLevel={sectionLevel} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}