'use client';

import { AnimatePresence, motion } from 'framer-motion';

type ProjectStatus = 'ONGOING' | 'UPCOMING' | 'COMPLETED';
type FilterStatus = 'ALL' | ProjectStatus;

interface FilterOption {
  value: FilterStatus;
  label: string;
}

interface ProjectFilterProps {
  label: string;
  options: FilterOption[];
  selected: FilterStatus;
  open: boolean;
  onToggle: () => void;
  onChange: (value: FilterStatus) => void;
  shouldReduceMotion: boolean | null;
  mobile?: boolean;
  activeLabel?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function ProjectFilter({
  label,
  options,
  selected,
  open,
  onToggle,
  onChange,
  shouldReduceMotion,
  mobile = false,
  activeLabel,
}: ProjectFilterProps) {
  if (mobile) {
    return (
      <div className="flex items-center justify-between gap-6 py-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-3">
            <span className="bg-brand-gold block h-[2px] w-8" />

            <span className="font-secondary text-brand-navy truncate text-[16px] font-medium tracking-[0.04em] uppercase">
              {activeLabel}
            </span>

            <span className="bg-brand-gold h-1.5 w-1.5 shrink-0 rounded-full" />
          </div>
        </div>

        <FilterDropdown
          label={label}
          options={options}
          selected={selected}
          open={open}
          onToggle={onToggle}
          onChange={onChange}
          shouldReduceMotion={shouldReduceMotion}
          mobile
        />
      </div>
    );
  }

  return (
    <FilterDropdown
      label={label}
      options={options}
      selected={selected}
      open={open}
      onToggle={onToggle}
      onChange={onChange}
      shouldReduceMotion={shouldReduceMotion}
    />
  );
}

function FilterDropdown({
  label,
  options,
  selected,
  open,
  onToggle,
  onChange,
  shouldReduceMotion,
  mobile = false,
}: Omit<ProjectFilterProps, 'activeLabel'>) {
  return (
    <div className="relative">
      <motion.button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        whileTap={
          mobile && !shouldReduceMotion
            ? { scale: 0.96 }
            : undefined
        }
        whileHover={
          !mobile && !shouldReduceMotion
            ? { y: -2 }
            : undefined
        }
        className={
          mobile
            ? `font-secondary relative flex h-[44px] items-center gap-3 overflow-hidden px-4 text-[9px] font-medium tracking-[0.16em] uppercase ${
                open
                  ? 'bg-brand-navy text-white'
                  : 'bg-[#f7f4f1] text-brand-navy'
              }`
            : 'group border-brand-navy/25 font-secondary text-brand-navy hover:border-brand-navy hover:bg-brand-navy flex h-[54px] w-[190px] items-center justify-between gap-8 border bg-transparent px-7 text-[11px] font-medium tracking-[0.14em] uppercase transition-all duration-300 hover:text-white'
        }
      >
        <span>{label}</span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease }}
          className="text-brand-gold"
        >
          ↓
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease }}
            className={`bg-background absolute right-0 z-50 mt-3 origin-top-right border border-[#d6ccc5] p-2 shadow-[0_25px_70px_rgba(23,29,75,0.14)] ${
              mobile ? 'w-[185px]' : 'w-[190px]'
            }`}
          >
            {options.map((option) => (
              <FilterOption
                key={option.value}
                label={option.label}
                active={selected === option.value}
                onClick={() => onChange(option.value)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterOption({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ x: 4 }}
      className={`font-secondary flex w-full items-center justify-between px-4 py-3.5 text-[10px] font-medium tracking-[0.09em] uppercase transition-all duration-300 sm:text-[11px] ${
        active
          ? 'bg-brand-navy text-white'
          : 'text-brand-navy hover:bg-white'
      }`}
    >
      <span>{label}</span>

      {active && (
        <span className="text-brand-gold">✓</span>
      )}
    </motion.button>
  );
}