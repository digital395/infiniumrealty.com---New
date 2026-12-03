import BlogCard from "./BlogCard";
import type { BlogCardData } from "@/data/blogs/types";

type Props = { label: string; heading: string; posts: BlogCardData[] };

export default function RelatedPosts({ label, heading, posts }: Props) {
  if (!posts.length) return null;

  return (
    <section className="bg-[#f4ebe4] px-4 pb-14 pt-4 md:pb-20">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 flex items-center gap-3 text-[11px] uppercase tracking-widest text-[#1b2150]">
          <span className="h-px w-5 bg-[#1b2150]" /> {label}
        </p>
        <h2 className="font-serif text-3xl text-[#1b2150] sm:text-4xl">{heading}</h2>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}