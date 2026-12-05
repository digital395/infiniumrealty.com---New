"use client";

import {
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";


const WHATSAPP_LINK =
  "https://api.whatsapp.com/send?phone=919787010000&text=I%20am%20an%20NRI%20interested%20in%20Infinium%20projects";



function Eyebrow({
  children,
  light = true,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span
        className={`h-[1px] w-[16px] ${light ? "bg-white/40" : "bg-[#292566]/40"}`}
      />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.16em] sm:text-[12px] ${
          light ? "text-white/60" : "text-[#292566]/60"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function Intro() {
  return (
    <section className="bg-[#292566] text-white">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pb-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-[58px] lg:pb-24">
        <div>
          <Eyebrow>NRI Corner</Eyebrow>
          <h2 className="font-primary text-[40px] font-normal leading-[1.05] tracking-[-0.025em] sm:text-[46px] lg:text-[50px] xl:text-[54px]">
            Your Home in Coimbatore, Wherever You Are
          </h2>
        </div>

        <div className="max-w-[520px] lg:ml-auto lg:pt-[30px]">
          <p className="text-[12px] font-medium uppercase leading-[1.8] tracking-[0.075em] text-white/65">
            Infinium is a new-age Coimbatore developer building sustainable,
            vibrant homes, specialising in villas. For our NRI customers we
            bring the same promise of quality, transparency and timely
            delivery, with a team that is just a call away.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#nri-enquiry"
              className="inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-[#292566] transition-opacity hover:opacity-85"
            >
              Talk to Our Team
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/70 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle size={15} strokeWidth={1.5} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


export default Intro;