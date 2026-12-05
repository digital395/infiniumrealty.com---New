import type { Metadata } from 'next';
import PageBanner from '@/components/common/PageBanner';
import StorySection from '@/components/common/StorySection';
import MasonryGallery from '@/components/section/testimonials/MasonryGallery';
import TestimonialsSection from '@/components/section/testimonials/TestimonialsSection';
import EnquirySection from '@/components/common/EnquirySection';
import { pageContent as c } from '@/data/testimonials';
// import PageHero from '@/components/common/inner-hero/main';
import Hero from '@/components/common/hero';
// export const metadata: Metadata = {
//   title: "Testimonials | Infinium Realty",
//   description: "Hear from the people who call Infinium home.",
// };

export default function TestimonialsPage() {
  return (
    <main className="overflow-x-hidden">
      <Hero {...c.hero} />
      {/* <PageHero data={c.hero} /> */}
      <StorySection {...c.story} />
      <MasonryGallery
        title={c.gallery.title}
        description={c.gallery.description}
        images={c.gallery.images}
      />
      <TestimonialsSection {...c.testimonials} />
      {/* <EnquirySection {...c.enquiry} form={<YourExistingEnquiryForm />} /> */}
      <EnquirySection {...c.enquiry} />
    </main>
  );
}
