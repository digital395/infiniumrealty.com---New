'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { octoberBlogDetails } from '@/data/blogs/octoberBlogDetails';

const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease,
    },
  },
};

export default function BlogSection() {
  const shouldReduceMotion = useReducedMotion();

  // Get the 3 latest blog posts
  const latestPosts = [...octoberBlogDetails]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 3);

  return (
    <section className="relative w-full overflow-hidden px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-24">
      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -left-32 h-72 w-72 rounded-full border border-[#c7955d]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -left-20 h-48 w-48 rounded-full border border-[#c7955d]/10"
      />

      <div className="relative z-10 mx-auto w-full max-w-345">
        {/* Section Heading */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease,
          }}
          className="mb-10 text-center sm:mb-12 lg:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#c7955d]" />

            <span className="text-[12px] font-bold tracking-[0.25em] text-[#a97947] uppercase sm:text-[13px]">
              Our Journal
            </span>

            <span className="h-px w-9 bg-[#c7955d]" />
          </div>

          <h2 className="font-primary text-[32px] leading-[1.2] font-medium tracking-[-0.8px] text-[#46362c] sm:text-[40px] lg:text-[48px]">
            Stay Informed With Our
            <br className="hidden sm:block" />

            <span className="text-[#bd8b55]">
              {' '}
              Latest Blog Posts
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-155 text-[14px] leading-[1.9] text-[#81746a] sm:text-[16px]">
            Explore fresh perspectives, inspiring ideas and insights
            from the world of refined living and exceptional
            experiences.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.12,
          }}
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8"
        >
          {latestPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              variants={cardVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -8,
                    }
              }
              transition={{
                duration: 0.35,
                ease,
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#e9ddd1] bg-[#fffdfb] shadow-[0_8px_30px_rgba(65,45,30,0.05)] transition-shadow duration-500 hover:shadow-[0_20px_45px_rgba(65,45,30,0.12)] sm:rounded-3xl"
            >
              <Link
                href={`/blog/${post.slug}`}
                aria-label={`Read ${post.title}`}
                className="flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-[#bd8b55] focus-visible:ring-inset"
              >
                {/* Image */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#e5d9ce] sm:aspect-[1.45/1]">
                  <Image
                    src={post.heroImage}
                    alt={post.heroAlt || post.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#211811]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Number */}
                  {/* <div className="absolute top-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-[#172044]/90 shadow-lg backdrop-blur-md sm:h-12 sm:w-12">
                    <span className="font-primary text-[19px] text-white sm:text-[21px]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div> */}

                  {/* Category */}
                  {/* <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md sm:text-[11px]">
                    {post.seo.keywords[0] || 'LIFESTYLE'}
                  </span> */}

                  {/* Hover Arrow */}
                  <span className="absolute top-5 right-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[#bd8b55] opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                  <h3 className="font-serif text-[20px] leading-[1.4] font-medium tracking-[-0.3px] text-[#49382d] transition-colors duration-300 group-hover:text-[#b5824c] sm:text-[21px] lg:text-[23px]">
                    {post.title}
                  </h3>

                
                  {/* Date + Read More */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#eee5dc] pt-5">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-medium tracking-wide text-[#a39488]">
                        {new Date(post.date).toLocaleDateString(
                          'en-IN',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          }
                        )}
                      </span>

                      <span className="mt-1 text-[13px] font-semibold tracking-wide text-[#8a7563] transition-colors duration-300 group-hover:text-[#bd8b55] sm:text-[14px]">
                        Read Article
                      </span>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e9ded3] bg-white text-[#bd8b55] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#bd8b55] group-hover:bg-[#bd8b55] group-hover:text-white">
                      <ArrowUpRight
                        size={19}
                        strokeWidth={1.7}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
