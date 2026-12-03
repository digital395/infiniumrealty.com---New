import type { Metadata } from "next";
import PageBanner from "@/components/common/PageBanner";
import EnquirySection from "@/components/common/EnquirySection";
import LeadForm from "@/components/common/LeadForm";
import TeamSection from "@/components/section/leadership/TeamSection";
import CareersBar from "@/components/section/leadership/CareersBar";
import VisionSection from "@/components/section/leadership/VisionSection";
import { leadershipContent as c } from "@/data/leadership";

export const metadata: Metadata = {
  title: "Leadership | Top Real Estate Company in Coimbatore",
  description:
    "Our team is composed of esteemed professionals with extensive experience in the industry.",
  openGraph: { images: c.hero.src ? [c.hero.src] : [] },
};

export default function LeadershipPage() {
  return (
    <main className="overflow-x-hidden">
      <PageBanner
        title={c.title}
        image={c.hero}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Leadership" }]}
      />
      <TeamSection {...c.team} />
      <CareersBar {...c.careers} />
      <VisionSection {...c.vision} />
      <EnquirySection form={<LeadForm source="leadership-page" />} />
    </main>
  );
}