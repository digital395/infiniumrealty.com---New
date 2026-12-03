'use client';

import { motion } from 'framer-motion';

type ProjectStatus = 'ONGOING' | 'UPCOMING' | 'COMPLETED';
type Tab = 'ALL' | ProjectStatus;

interface ProjectTab {
  key: Tab;
  label: string;
}

interface ProjectTabsProps {
  tabs: ProjectTab[];
  active: Tab;
  onChange: (tab: Tab) => void;
  shouldReduceMotion: boolean | null;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectTabs({
  tabs,
  active,
  onChange,
  shouldReduceMotion,
}: ProjectTabsProps) {
  return (
    <div className="w-auto">
      <div className="flex min-w-max border border-[#d6ccc5]">
        {tabs.map((tab) => {
          const isActive = active === tab.key;

          return (
            <motion.button
              key={tab.key}
              type="button"
              onClick={() => onChange(tab.key)}
              whileHover={
                shouldReduceMotion ? undefined : { y: -2 }
              }
              whileTap={
                shouldReduceMotion ? undefined : { scale: 0.98 }
              }
              className={`font-secondary relative h-[54px] min-w-[175px] overflow-hidden border-r border-[#d6ccc5] px-6 text-[11px] font-medium tracking-[0.09em] uppercase transition-all duration-500 last:border-r-0 ${
                isActive
                  ? 'bg-brand-navy text-white'
                  : 'bg-[#eee5de]/70 text-brand-navy hover:bg-white'
              }`}
            >
              {isActive && (
                <>
                  <motion.span
                    layoutId="project-active-tab"
                    className="bg-brand-navy absolute inset-0"
                    transition={{ duration: 0.45, ease }}
                  />

                  <motion.span
                    layoutId="project-active-line"
                    className="bg-brand-gold absolute bottom-0 left-0 z-20 h-[3px] w-full"
                    transition={{ duration: 0.45, ease }}
                  />
                </>
              )}

              <span className="relative z-10">
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}