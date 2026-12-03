'use client';

import { motion, useReducedMotion } from 'framer-motion';

type VisionItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

const visionItems: VisionItem[] = [
  {
    id: '01',
    title: 'Transparency',
    description: 'Open communication, built on trust.',
    icon: '/images/about/vission/1.png',
  },
  {
    id: '02',
    title: 'Customer Centricity',
    description: 'People at the centre of our decisions.',
    icon: '/images/about/vission/2.png',
  },
  {
    id: '03',
    title: 'Excellence',
    description: 'Quality in every considered detail.',
    icon: '/images/about/vission/3.png',
  },
  {
    id: '04',
    title: 'Team Work',
    description: 'A shared commitment to better living.',
    icon: '/images/about/vission/4.png',
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function OurVision() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="w-full overflow-hidden bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-[5.5%] lg:py-18">
      <div className="mx-auto w-full max-w-360">
        {/* --------------------------------
            TOP CONTENT
        --------------------------------- */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[20%_1fr] lg:gap-8">
          {/* Small Label */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 10,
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
              duration: 0.7,
              ease,
            }}
            className="pt-1 lg:pt-2"
          >
            <p className="font-secondary text-[9px] font-medium tracking-[0.18em] text-[#5c5260] uppercase sm:text-[10px]">
              Our Vision
            </p>
          </motion.div>

          {/* Vision Statement */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 20,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.9,
              ease,
            }}
          >
            <h2 className="font-primary text-[28px] leading-[1.12] font-normal tracking-[-0.4px] text-[#26304b] sm:text-[34px] md:text-[40px] lg:text-[42px] xl:text-[46px]">
              To create value for all our customers and stakeholders, across our passionate journey
              of delivering vibrant living spaces, thereby enriching people's lifestyles at every
              given opportunity.
            </h2>
          </motion.div>
        </div>

        {/* --------------------------------
            VALUES
        --------------------------------- */}
        <div className="mt-12 sm:mt-14 lg:mt-16">
          {/* Mobile horizontal scroll */}
          <div className="-mx-5 scrollbar-none overflow-x-auto px-5 [-ms-overflow-style:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max gap-5 lg:grid lg:w-full lg:grid-cols-4 lg:gap-10">
              {visionItems.map((item, index) => (
                <VisionCard
                  key={item.id}
                  item={item}
                  index={index}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VisionCard({
  item,
  index,
  shouldReduceMotion,
}: {
  item: VisionItem;
  index: number;
  shouldReduceMotion: boolean | null;
}) {
  return (
    <motion.article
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
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease,
      }}
      className="w-[72vw] max-w-77.5 shrink-0 lg:w-auto lg:max-w-none"
    >
      {/* Icon */}
      <div className="flex h-31.25 items-center justify-center sm:h-33.75 lg:h-36.25">
        <img
          src={item.icon}
          alt=""
          aria-hidden="true"
          className="h-20.5 w-20.5 object-contain sm:h-23 sm:w-23 lg:h-26.25 lg:w-26.25"
        />
      </div>

      {/* Divider */}
      <div className="h-px w-full bg-[#8d8b8b]" />

      {/* Content */}
      <div className="pt-5 lg:pt-5">
        {/* Number */}
        <p className="font-secondary text-[8px] font-medium tracking-[0.12em] text-[#c7a77d]">
          {item.id}
        </p>

        {/* Title */}
        <h3
          className={`font-primary mt-3 text-[20px] leading-none font-normal text-[#465066] sm:text-[21px] lg:text-[22px] ${index === 2 ? 'text-[#18213f]' : ''} `}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p className="font-secondary mt-5 max-w-65 text-[10px] leading-[1.4] text-[#c1b8b1] sm:text-[11px]">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
