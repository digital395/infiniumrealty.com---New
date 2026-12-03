import ContactSection from '@/components/common/cta';
import About from '@/components/section/infinihomes/about';
import { InfiniHomeData } from '@/data/infinihome';
import Hero from '@/components/common/hero';

export default function AboutUs() {
      const { hero,contact,about } = InfiniHomeData;
  
  return (
    <>
      <Hero {...hero} />
      <About data={about} />
      <ContactSection data={contact} />
    </>
  );
}
