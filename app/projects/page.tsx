import ContactSection from '@/components/common/cta';
import PageHero from '@/components/common/inner-hero/main';
import ProjectCollection from '@/components/section/project/main/overview/projectcollection';
import { projectOverviewData } from '@/data/project-overview';

export default function ProjectsPage() {
  const { projects, contact } = projectOverviewData;

  return (
    <>
      <PageHero data={projectOverviewData.hero} />
      <ProjectCollection data={projects} />
      <ContactSection data={contact} />
    </>
  );
}
