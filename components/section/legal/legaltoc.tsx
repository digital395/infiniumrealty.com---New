'use client';

import { useEffect, useState } from 'react';
import type { LegalSubItem } from '@/types/legal';

type Item = {
  id: string;
  number: string;
  label: string;
  subs: LegalSubItem[];
};

export function LegalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = items.flatMap((i) => [i.id, ...i.subs.map((s) => s.id)]);
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  const list = (
    <ol className="space-y-1">
      {items.map((item) => {
        const inSection =
          active === item.id || item.subs.some((s) => s.id === active);
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              aria-current={inSection ? 'true' : undefined}
              className={`flex items-baseline gap-3 border-l-2 py-2 pl-4 pr-2 text-sm leading-snug transition-colors ${
                inSection
                  ? 'border-brand-gold font-medium text-brand-navy'
                  : 'border-border text-text-secondary hover:border-brand-gold/60 hover:text-brand-navy'
              }`}
            >
              <span className="font-primary text-xs text-brand-gold">
                {item.number}
              </span>
              <span>{item.label}</span>
            </a>

            {inSection && item.subs.length > 0 && (
              <ul className="my-1 space-y-0.5 border-l-2 border-brand-gold pb-1 pl-4">
                {item.subs.map((sub) => (
                  <li key={sub.id}>
                    <a
                      href={`#${sub.id}`}
                      onClick={() => setOpen(false)}
                      className={`block py-1.5 pl-6 pr-2 text-[13px] leading-snug transition-colors ${
                        active === sub.id
                          ? 'font-medium text-brand-blue'
                          : 'text-text-secondary hover:text-brand-navy'
                      }`}
                    >
                      {sub.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Mobile / tablet: collapsible */}
      <div className="mb-8 rounded-xl border border-border bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-center justify-between px-5 py-4 text-left"
        >
          <span className="font-primary text-lg text-brand-navy">
            On this page
          </span>
          <svg
            className={`size-5 text-brand-gold transition-transform ${open ? 'rotate-180' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {open && (
          <div className="max-h-[60vh] overflow-y-auto border-t border-border px-3 py-3">
            {list}
          </div>
        )}
      </div>

      {/* Desktop: sticky sidebar */}
      <nav
        aria-label="Table of contents"
        className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 lg:block"
      >
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-brand-gold">
          On this page
        </p>
        {list}
      </nav>
    </>
  );
}