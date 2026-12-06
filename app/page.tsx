import ContactSection from '@/components/common/cta';
import FloatingContactButtons from '@/components/common/floating';
import BlogSection from '@/components/section/home/blog';
// import Hero from '@/components/section/home/hero';
import VideoSection from '@/components/section/home/video';
import OriginCollective from '@/components/section/home/testimonial';
import GroupOfCompanies from '@/components/section/home/company';
import StatSection from '@/components/section/home/stat';
import AboutInfinium from '@/components/section/home/about';
import ProjectsSection from '@/components/section/home/project';
import Core from '@/components/section/home/core';
import { HomeData } from '@/data/home';
import HeroCoreTransition from '@/components/section/home/coretransition';
import ProjectsReveal from '@/components/section/home/projectreveal';
import FaqSection from '@/components/section/home/faq';
import PromoOverlay from '@/components/common/promo/promoOverlay';
import Hero from '@/components/common/hero2';

export default function Home() {
  const { contact, testimonial } = HomeData;

  return (
    <>
    {/* <Hero /> */}
      <HeroCoreTransition>
        <ProjectsSection />
      </HeroCoreTransition>
      <FloatingContactButtons />
      <AboutInfinium />
      <StatSection />
      <VideoSection />
      <GroupOfCompanies />
      <OriginCollective data={testimonial} />
      <BlogSection />
      <FaqSection />
      <ContactSection data={contact} />
      <PromoOverlay />
    </>
  );
}
