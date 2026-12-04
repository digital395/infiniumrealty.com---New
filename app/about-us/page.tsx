import Hero from '@/components/common/hero';
import OurVision from '@/components/section/about/vision';
import ContactSection from '@/components/common/cta';
import OurStory from '@/components/section/about/about/story';
import LivingApproach from '@/components/section/about/about/about';
import { AboutData } from '@/data/about';
import VantaHero from '@/components/common/cloud/hero';

export default function AboutUs() {
      const { hero,contact } = AboutData;
  
  return (
    <>
    <VantaHero />
      <Hero {...hero} />
      <OurStory />
      <LivingApproach />
      <OurVision />
      <ContactSection data={contact} />
    </>
  );
}
