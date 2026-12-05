"use client";

import { useState } from "react";

type NeighbourhoodItem = { text: string; distance?: string };
type NeighbourhoodGroup = { title: string; items: NeighbourhoodItem[] };
type NeighbourhoodFact = { value: string; label: string };

interface ProjectNeighbourhoodProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  locationLabel?: string;
  locationHref?: string;

  mapImage?: string;
  mapImageAlt?: string;
  mapEmbedUrl?: string;

  quickFacts?: NeighbourhoodFact[];
  advantages?: NeighbourhoodGroup[];
}

const label =
  "font-secondary text-[8px] font-medium uppercase tracking-[0.2em] md:text-[9px]";

export default function ProjectNeighbourhood({
  eyebrow = "THE NEIGHBOURHOOD",
  title,
  description,
  locationLabel,
  locationHref,
  mapImage,
  mapImageAlt = "Project location map",
  mapEmbedUrl,
  quickFacts,
  advantages,
}: ProjectNeighbourhoodProps) {
  const groups = (advantages ?? []).filter((g) => g.items?.length > 0);
  const facts = quickFacts ?? [];

  const hasMap = Boolean(mapImage || mapEmbedUrl);
  const hasBoth = Boolean(mapImage && mapEmbedUrl);
  const hasAdvantages = groups.length > 0;

  const [view, setView] = useState<"image" | "live">(
    mapImage ? "image" : "live"
  );
  const [active, setActive] = useState(0);

  const activeGroup = groups[Math.min(active, groups.length - 1)];

  return (
    <section className="w-full bg-white px-6 py-16 text-[#071a38] md:px-12 md:py-24 lg:px-[46px] lg:py-[82px]">
      <div className="mx-auto flex w-full max-w-[1520px] flex-col">
        {/* HEADER */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16 lg:grid-cols-[1.25fr_0.75fr] lg:gap-[80px]">
          <div>
            {eyebrow && (
              <p className={`${label} text-[#071a38]/75`}>{eyebrow}</p>
            )}

            {title && (
              <h2 className="font-primary mt-8 max-w-[720px] whitespace-pre-line text-[42px] font-light leading-[1.02] tracking-[-0.045em] sm:text-[50px] md:mt-9 md:text-[58px] lg:text-[62px]">
                {title}
              </h2>
            )}
          </div>

          {description && (
            <div className="md:pt-[43px]">
              <p className="font-secondary max-w-[440px] text-[12px] font-light leading-[1.55] tracking-[0.005em] text-[#071a38]/90 md:text-[13px]">
                {description}
              </p>
            </div>
          )}
        </div>

        {/* QUICK FACTS */}
        {facts.length > 0 && (
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:mt-20 md:grid-cols-4 md:gap-x-10">
            {facts.map((fact) => (
              <div
                key={`${fact.value}-${fact.label}`}
                className="border-t border-[#071a38]/25 pt-4"
              >
                <dt className="font-primary text-[30px] font-light leading-none tracking-[-0.04em] md:text-[38px]">
                  {fact.value}
                </dt>

                <dd
                  className={`${label} mt-3 max-w-[200px] leading-[1.7] text-[#071a38]/70`}
                >
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* MAP + ADVANTAGES */}
        {(hasMap || hasAdvantages) && (
          <div
            className={`mt-14 grid grid-cols-1 gap-10 md:mt-20 ${
              hasMap && hasAdvantages
                ? "lg:grid-cols-[1.1fr_0.9fr] lg:gap-[64px]"
                : ""
            }`}
          >
            {/* MAP PANEL */}
            {hasMap && (
              <div className="flex min-h-[420px] flex-col overflow-hidden border border-[#071a38]/15 bg-[#071a38]/[0.04]">
                <div className="relative min-h-[360px] flex-1">
                  {view === "image" && mapImage ? (
                    <img
                      src={mapImage}
                      alt={mapImageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                  ) : mapEmbedUrl ? (
                    <iframe
                      src={mapEmbedUrl}
                      title={mapImageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : null}

                  {hasBoth && (
                    <div
                      role="tablist"
                      aria-label="Map view"
                      className="absolute left-4 top-4 z-10 flex bg-[#eee8de] shadow-sm"
                    >
                      {(
                        [
                          ["image", "LOCATION MAP"],
                          ["live", "LIVE MAP"],
                        ] as const
                      ).map(([key, text]) => (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={view === key}
                          onClick={() => setView(key)}
                          className={`${label} px-4 py-3 transition-colors duration-300 ${
                            view === key
                              ? "bg-[#071a38] text-[#eee8de]"
                              : "text-[#071a38]/70 hover:text-[#071a38]"
                          }`}
                        >
                          {text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {(locationLabel || locationHref) && (
                  <div className="flex flex-col gap-3 bg-[#071a38] px-5 py-4 text-[#eee8de] sm:flex-row sm:items-center sm:justify-between">
                    {locationLabel && (
                      <p className={`${label} flex items-center gap-3`}>
                        <span
                          aria-hidden
                          className="inline-block h-[7px] w-[7px] rounded-full bg-[#eee8de]"
                        />
                        {locationLabel}
                      </p>
                    )}

                    {locationHref && (
                      <a
                        href={locationHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${label} text-[#eee8de]/75 transition-colors duration-300 hover:text-[#eee8de]`}
                      >
                        VIEW PROJECT LOCATION ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ADVANTAGES */}
            {hasAdvantages && activeGroup && (
              <div className="flex flex-col">
                <p className={`${label} text-[#071a38]/75`}>
                  LOCATION ADVANTAGES
                </p>

                {groups.length > 1 ? (
                  <div
                    role="tablist"
                    aria-label="Location advantage categories"
                    className="mt-6 flex gap-x-7 gap-y-3 overflow-x-auto border-b border-[#071a38]/20 md:flex-wrap md:overflow-visible"
                  >
                    {groups.map((group, i) => {
                      const selected = i === active;

                      return (
                        <button
                          key={group.title}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActive(i)}
                          className={`${label} -mb-px shrink-0 whitespace-nowrap border-b pb-4 transition-colors duration-300 ${
                            selected
                              ? "border-[#071a38] text-[#071a38]"
                              : "border-transparent text-[#071a38]/55 hover:text-[#071a38]"
                          }`}
                        >
                          {group.title}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <h3 className="font-primary mt-6 border-b border-[#071a38]/20 pb-4 text-[22px] font-light tracking-[-0.03em]">
                    {activeGroup.title}
                  </h3>
                )}

                <ul role="tabpanel" className="mt-2">
                  {activeGroup.items.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-baseline justify-between gap-6 border-b border-[#071a38]/12 py-4"
                    >
                      <span className="font-secondary text-[12px] font-light leading-[1.65] text-[#071a38]/90 md:text-[13px]">
                        {item.text}
                      </span>

                      {item.distance && (
                        <span
                          className={`${label} shrink-0 whitespace-nowrap tabular-nums`}
                        >
                          {item.distance}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                {!hasMap && locationHref && (
                  <a
                    href={locationHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${label} mt-8 self-start text-[#071a38]/70 transition-colors duration-300 hover:text-[#071a38]`}
                  >
                    VIEW PROJECT LOCATION ↗
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* TEXT-ONLY FALLBACK */}
        {!hasMap && !hasAdvantages && (locationLabel || locationHref) && (
          <div className="mt-16 flex flex-col gap-7 md:mt-24 md:flex-row md:items-end md:justify-between">
            {locationLabel && (
              <p className={`${label} text-[#071a38]/70`}>
                {locationLabel}
              </p>
            )}

            {locationHref && (
              <a
                href={locationHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${label} text-[#071a38]/70 transition-colors duration-300 hover:text-[#071a38]`}
              >
                VIEW PROJECT LOCATION ↗
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
