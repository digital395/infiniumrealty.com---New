import { AnimatePresence, motion } from 'framer-motion';
import type { NavItem } from '@/data/navbar';
import ArrowIcon from './ArrowIcon';
import ChevronIcon from './ChevronIcon';
import SmartLink from './SmartLink';
import { dropdownVariants } from './animation';
import { navLinkClass, navText } from './constants';

type Props = {
  item: NavItem;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
  duration?: number;
  light?: boolean;
};

export default function DesktopMegaMenu({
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
      <div className="relative">
        <SmartLink
          href={item.href}
          onClick={onClose}
          className={`
            group relative
            ${navLinkClass}
            ${light ? 'text-white' : 'text-brand-navy'}
            hover:text-brand-gold
            transition-colors duration-300
          `}
        >
          {item.label}

          <motion.span
            className="
              absolute bottom-1 left-0
              h-0.5
              origin-left
              rounded-full
              bg-brand-gold
            "
            animate={{
              width: open ? '100%' : '0%',
            }}
            whileHover={{
              width: '100%',
            }}
            transition={{
              duration: 0.25,
            }}
          />
        </SmartLink>
      </div>

      <button
        type="button"
        aria-label={`Toggle ${item.label}`}
        aria-expanded={open}
        onClick={onToggle}
        className={`
          flex h-8 w-8 items-center justify-center
          rounded-full
          ${light ? 'text-white' : 'text-brand-navy'}
          transition-colors
          hover:bg-brand-gold/10
          hover:text-brand-gold
        `}
      >
        <ChevronIcon open={open} />
      </button>

     <AnimatePresence>
  {open && (
    <motion.div
      key="desktop-projects"
      variants={dropdownVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={duration === 0 ? { duration: 0 } : undefined}
      className="
        absolute top-full left-1/2 z-[110]
        hidden
        w-[min(1050px,calc(100vw-48px))]
        -translate-x-1/2
        border-t border-white/10
        bg-[#142f59]/98
        shadow-2xl shadow-black/20
        backdrop-blur-2xl
        lg:block
      "
    >
      <div className="grid grid-cols-3 gap-0 px-8 py-7">
        {item.children?.map((category, index) => (
          <div
            key={category.label}
            className={`
              min-w-0
              ${index > 0 ? 'border-l border-white/10 pl-8' : ''}
              ${index < (item.children?.length ?? 0) - 1 ? 'pr-8' : ''}
            `}
          >
            {/* Category title */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-0.5 w-6 shrink-0 bg-brand-gold" />

              <h3 className="whitespace-nowrap text-[16px] font-medium text-brand-gold">
                {category.label}
              </h3>
            </div>

            {/* Projects */}
            <ul className="space-y-3.5">
              {category.children?.map((project) => (
                <li key={project.label}>
                  <SmartLink
                    href={project.href}
                    onClick={onClose}
                    className="
                      group flex
                      items-center
                      gap-3
                      whitespace-nowrap
                      text-[15px]
                      font-normal
                      leading-none
                      text-white/95
                      transition-all
                      duration-200
                      hover:translate-x-1
                      hover:text-[#e8bd88]
                    "
                  >
                    <span className="whitespace-nowrap">
                      {project.label}
                    </span>

                    {project.href && (
                      <ArrowIcon
                        className="
                          shrink-0
                          text-brand-gold
                          opacity-0
                          transition-all
                          duration-200
                          group-hover:translate-x-1
                          group-hover:opacity-100
                        "
                      />
                    )}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  )}
</AnimatePresence>
    </div>
  );
}