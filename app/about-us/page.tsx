import Hero from '@/components/common/hero';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import OurStory from '@/components/section/about/about/story';
import LivingApproach from '@/components/section/about/about/about';
import { AboutData } from '@/data/about';
import PageHero from '@/components/common/inner-hero/main';

export default function AboutUs() {
  const { contact } = AboutData;

  return (
    <>
      <PageHero data={AboutData.hero} />
      <OurStory />
      <LivingApproach />
      <OurVision />
      <ContactSection data={contact} />
    </>
  );
}
