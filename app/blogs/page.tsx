// import type { Metadata } from "next";
import EnquirySection from '@/components/common/EnquirySection';
import LeadForm from '@/components/common/LeadForm';
import BlogsSection from '@/components/section/blogs/BlogsSection';
import { blogCategories, blogsPageContent as c, getBlogCards } from '@/data/blogs';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/hero3';
import ContactSection from '@/components/common/cta';
import { InfiniHomeData } from '@/data/infinihome';

// export const metadata: Metadata = {
//   title: c.seo.title,
//   description: c.seo.description,
// };

export default function BlogsPage() {
  const { contact} = InfiniHomeData;
  const cards = getBlogCards();

  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />

      <BlogsSection
        label={c.intro.label}
        heading={c.intro.heading}
        cards={cards}
        categories={blogCategories}
        copy={c.toolbar}
      />
      <ContactSection data={contact} />
    </main>
  );
}
