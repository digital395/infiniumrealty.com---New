import { AnimatePresence, motion } from 'framer-motion';
import type { NavItem } from '@/data/navbar';
import ArrowIcon from './ArrowIcon';
import ChevronIcon from './ChevronIcon';
import SmartLink from './SmartLink';
import { dropdownVariants } from './animation';
import { navLinkClass } from './constants';

type Props = {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
  duration?: number;
  light?: boolean;
};

export default function DesktopDropdown({
  item,
  open,
  onToggle,
  onOpen,
  onClose,
  duration,
  light = false,
}: Props) {
  return (
    <div className="flex items-center gap-1" onMouseEnter={onOpen}>
      <div>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className={`
            ${navLinkClass}
            relative gap-2
            ${light ? 'text-white' : 'text-brand-navy'}
            hover:text-brand-gold
            transition-colors duration-300
          `}
        >
          {item.label}

          <ChevronIcon open={open} />

          <motion.span
            className="absolute bottom-1 left-0 h-0.5 bg-brand-gold"
            animate={{ width: open ? '100%' : '0%' }}
            transition={{ duration: 0.25 }}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key={`dropdown-${item.label}`}
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={duration === 0 ? { duration: 0 } : undefined}
            className="absolute top-full z-120 mt-2 w-57.5 -translate-x-1/2 overflow-hidden border-t border-white/10 bg-[#142f59]/98 p-2 shadow-xl backdrop-blur-xl"
          >
            {item.children?.map((child) => (
              <SmartLink
                key={child.label}
                href={child.href}
                onClick={onClose}
                className="flex min-h-11 items-center justify-between rounded-md px-3 text-[14px] text-white/90 transition-colors hover:bg-white/10 hover:text-[#e8bd88]"
              >
                {child.label}
                <ArrowIcon className="text-brand-gold" />
              </SmartLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}