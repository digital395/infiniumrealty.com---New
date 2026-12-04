import ContactSection from '@/components/common/cta';
import About from '@/components/section/infinihomes/about';
import { InfiniHomeData } from '@/data/infinihome';
import PageHero from '@/components/common/inner-hero/main';

export default function AboutUs() {
      const { hero,contact,about } = InfiniHomeData;
  
  return (
    <>
      <PageHero data={InfiniHomeData.hero} />
      <About data={about} />
      <ContactSection data={contact} />
    </>
  );
}
