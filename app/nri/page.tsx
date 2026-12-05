import ContactSection from '@/components/common/cta';
import PageHero from '@/components/common/inner-hero/main';
import { nriData } from '@/data/nri';

export default function ProjectsPage() {
  const { contact } = nriData;

  return (
    <>
      <PageHero data={nriData.hero} />
      <ContactSection data={contact} />
    </>
  );
}