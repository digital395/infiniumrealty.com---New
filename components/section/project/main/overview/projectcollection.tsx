'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';

import ProjectCard from './ProjectCard';
import ProjectFilter from './ProjectFilter';
import ProjectTabs from './ProjectTabs';

const ease = [0.22, 1, 0.36, 1] as const;

type ProjectStatus = 'ONGOING' | 'UPCOMING' | 'COMPLETED';
type FilterStatus = 'ALL' | ProjectStatus;
type Tab = 'ALL' | ProjectStatus;

export interface Project {
  readonly id: number;
  readonly status: ProjectStatus;
  readonly propertyType: string;
  readonly location: string;
  readonly title: string;
  readonly specification: string;
  readonly image: string;
  readonly href: string;
}

interface ProjectCollectionProps {
  data: {
    eyebrow: string;
    title: string;
    description: string;

    tabs: {
      all: string;
      ongoing: string;
      upcoming: string;
      completed: string;
    };

    filter: {
      label: string;
      all: string;
      ongoing: string;
      upcoming: string;
      completed: string;
    };

    emptyState: string;
    discoverLabel: string;
    items: readonly Project[];
  };
}

export default function ProjectCollection({
  data,
}: ProjectCollectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<Tab>('ALL');
  const [selectedStatus, setSelectedStatus] =
    useState<FilterStatus>('ALL');
  const [filterOpen, setFilterOpen] = useState(false);

  const tabs = useMemo(
    () =>
      [
        { key: 'ALL' as const, label: data.tabs.all },
        { key: 'ONGOING' as const, label: data.tabs.ongoing },
        { key: 'UPCOMING' as const, label: data.tabs.upcoming },
        { key: 'COMPLETED' as const, label: data.tabs.completed },
      ].filter((tab) => {
        if (!tab.label?.trim()) return false;

        if (tab.key === 'ALL') {
          return data.items.length > 0;
        }

        return data.items.some(
          (project) => project.status === tab.key
        );
      }),
    [data.tabs, data.items]
  );

  const filterOptions = useMemo(
    () =>
      [
        { value: 'ALL' as const, label: data.filter.all },
        { value: 'ONGOING' as const, label: data.filter.ongoing },
        { value: 'UPCOMING' as const, label: data.filter.upcoming },
        { value: 'COMPLETED' as const, label: data.filter.completed },
      ].filter((option) => {
        if (!option.label?.trim()) return false;

        if (option.value === 'ALL') {
          return data.items.length > 0;
        }

        return data.items.some(
          (project) => project.status === option.value
        );
      }),
    [data.filter, data.items]
  );

  const filteredProjects = useMemo(() => {
    return data.items.filter((project) => {
      const matchesTab =
        activeTab === 'ALL' || project.status === activeTab;

      const matchesFilter =
        selectedStatus === 'ALL' ||
        project.status === selectedStatus;

      return matchesTab && matchesFilter;
    });
  }, [data.items, activeTab, selectedStatus]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setSelectedStatus(tab);
    setFilterOpen(false);
  };

  const handleFilterChange = (status: FilterStatus) => {
    setSelectedStatus(status);
    setActiveTab(status);
    setFilterOpen(false);
  };

  return (
    <section className="bg-background relative w-full overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-[5vw] lg:py-[5vw]">
      {/* Background */}
      <div
        aria-hidden
        className="bg-brand-gold/[0.035] pointer-events-none absolute top-[100px] right-[-180px] h-[500px] w-[500px] rounded-full blur-3xl"
      />

      <div
        aria-hidden
        className="bg-brand-navy/[0.025] pointer-events-none absolute top-[45%] left-[-200px] h-[450px] w-[450px] rounded-full blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1680px]">
        {/* Introduction */}
        <motion.header
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 35 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease }}
          className="max-w-[1050px]"
        >
          <div className="flex items-center gap-4">
            <span className="bg-brand-gold h-px w-11" />

            <span className="font-secondary text-brand-navy text-[10px] font-medium tracking-[0.18em] uppercase sm:text-[11px] lg:text-[12px]">
              {data.eyebrow}
            </span>
          </div>

          <div className="relative mt-4">
            <h2 className="font-primary text-brand-navy max-w-[950px] text-[48px] leading-[0.98] font-normal tracking-[-1.8px] sm:text-[60px] md:text-[70px] lg:text-[5.5vw] xl:text-[82px]">
              {data.title}
            </h2>

            <div className="bg-brand-gold mt-5 h-[2px] w-[70px] sm:w-[90px]" />
          </div>

          <p className="font-secondary mt-5 max-w-[720px] text-[13px] leading-[1.8] text-[#4e5564] sm:text-[14px] lg:text-[15px] xl:text-[16px]">
            {data.description}
          </p>
        </motion.header>

        {/* Controls */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="mt-10 lg:mt-[3.5vw]"
        >
          <div className="lg:hidden">
            <ProjectFilter
              mobile
              label={data.filter.label}
              options={filterOptions}
              selected={selectedStatus}
              open={filterOpen}
              onToggle={() => setFilterOpen((open) => !open)}
              onChange={handleFilterChange}
              activeLabel={
                tabs.find((tab) => tab.key === activeTab)?.label
              }
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>

          <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-4">
            <ProjectTabs
              tabs={tabs}
              active={activeTab}
              onChange={handleTabChange}
              shouldReduceMotion={shouldReduceMotion}
            />

            <ProjectFilter
              label={data.filter.label}
              options={filterOptions}
              selected={selectedStatus}
              open={filterOpen}
              onToggle={() => setFilterOpen((open) => !open)}
              onChange={handleFilterChange}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 px-2 sm:mt-16 sm:grid-cols-2 sm:gap-y-16 md:px-10 lg:mt-[4.5vw] lg:gap-x-[5vw] lg:gap-y-[4.5vw] xl:gap-x-[5.5vw]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                discoverLabel={data.discoverLabel}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty */}
        <AnimatePresence>
          {!filteredProjects.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[300px] items-center justify-center"
            >
              <div className="text-center">
                <div className="bg-brand-gold mx-auto mb-5 h-px w-10" />

                <p className="font-secondary text-text-secondary text-[13px] sm:text-[14px]">
                  {data.emptyState}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}