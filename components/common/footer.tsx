
import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

import { Dock, DockIcon } from "@/components/ui/dock";
import { footerContent as f } from "@/data/site";

const icons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
};

type SocialIconName = keyof typeof icons;

const linkCls = "text-sm text-white/70 transition hover:text-white";

const headCls =
  "mb-2 text-xs font-semibold uppercase tracking-widest text-white";

export default function Footer() {
  return (
    <footer className="bg-[#1b2150] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        {/* Top row */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/20 pb-6 md:flex-row md:items-center">
          <Link
            href="/"
            aria-label={f.logo.alt}
            className="relative block h-10 w-36"
          >
            {f.logo.src ? (
              <Image
                src={f.logo.src}
                alt={f.logo.alt}
                fill
                sizes="144px"
                className="object-contain object-left"
              />
            ) : (
              <span className="font-serif text-2xl tracking-wide">
                INFINIUM
              </span>
            )}
          </Link>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-xs uppercase tracking-widest">
              {f.topNav.map((n) => (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    className="text-white/80 transition hover:text-white"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {f.columns.map((col) => (
            <div key={col.title}>
              <h3 className={headCls}>{col.title}</h3>

              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + Socials */}
        <div className="flex flex-col gap-8 border-t border-white/20 pt-8 md:flex-row md:items-end md:justify-between">
          {/* Get in touch - left */}
          <div>
            <h3 className={headCls}>Get in touch</h3>

            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/80">
              <a
                href={`mailto:${f.getInTouch.email}`}
                className="transition hover:text-white"
              >
                Email {f.getInTouch.email}
              </a>

              {f.getInTouch.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p.replace(/\s/g, "")}`}
                  className="transition hover:text-white"
                >
                  Contact {p}
                </a>
              ))}
            </div>
          </div>
          {/* Social Dock - bottom right */}
            <div className="flex flex-col items-start gap-2">
            <h3 className={headCls}>Follow Us</h3>

            <Dock
                iconSize={40}
                iconMagnification={60}
                iconDistance={100}
                className="mx-0 mt-0 border-white/20 bg-white/10"
            >
                {f.socials.map((s) => {
                const Icon = icons[s.icon as SocialIconName];
                if (!Icon) return null;

                return (
                    <DockIcon
                    key={s.label}
                    className="bg-white/10 text-white transition-colors hover:bg-white hover:text-[#1b2150]"
                    >
                    <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        title={s.label}
                        className="flex size-full items-center justify-center"
                    >
                        <Icon className="size-full" aria-hidden="true" />
                    </a>
                    </DockIcon>
                );
                })}
            </Dock>
            </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 text-[11px] text-white/60 md:flex-row md:items-center md:justify-between">
          <p className="uppercase tracking-wide">{f.copyright}</p>

          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {f.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}

            <li>
              Site by{" "}
              <a href={f.credit.href} className="hover:text-white">
                {f.credit.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
