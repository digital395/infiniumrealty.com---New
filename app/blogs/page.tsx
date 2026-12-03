import type { Metadata } from "next";
import PageBanner from "@/components/common/PageBanner";
import EnquirySection from "@/components/common/EnquirySection";
import LeadForm from "@/components/common/LeadForm";
import BlogsSection from "@/components/section/blogs/BlogsSection";
import { blogCategories, blogsPageContent as c, getBlogCards } from "@/data/blogs";

export const metadata: Metadata = {
  title: c.seo.title,
  description: c.seo.description,
};

export default function BlogsPage() {
  const cards = getBlogCards();

  return (
    <main className="overflow-x-hidden">
      <PageBanner
        title={c.title}
        image={c.hero}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
      />
      <BlogsSection
        label={c.intro.label}
        heading={c.intro.heading}
        cards={cards}
        categories={blogCategories}
        copy={c.toolbar}
      />
      <EnquirySection form={<LeadForm source="blogs-page" />} />
    </main>
  );
}