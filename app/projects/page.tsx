import ContactSection from '@/components/common/cta';
import Hero from '@/components/common/hero';
import ProjectCollection from '@/components/section/project/main/overview/projectcollection';
import { projectOverviewData } from '@/data/project-overview';

export default function ProjectsPage() {
  const { hero, projects, contact } = projectOverviewData;

  return (
    <>
      <Hero {...hero} />
      <ProjectCollection data={projects} />
      <ContactSection data={contact} />
    </>
  );
}