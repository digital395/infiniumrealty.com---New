import { AnimatePresence, motion } from 'framer-motion';
import type { NavItem } from '@/data/navbar';
import ArrowIcon from './ArrowIcon';
import ChevronIcon from './ChevronIcon';
import SmartLink from './SmartLink';
import { ease, itemVariants } from './animation';

type Props = {
  item: NavItem;
  openItem: string | null;
  onToggle: (label: string) => void;
  onClose: () => void;
  shouldReduceMotion: boolean | null;
};

export default function MobileNavigationItem({
  item,
  openItem,
  onToggle,
  onClose,
  shouldReduceMotion,
}: Props) {
  const open = openItem === item.label;

  if (!item.children?.length) {
    return (
      <motion.div variants={itemVariants}>
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="flex min-h-[52px] items-center justify-between border-b border-white/10 text-[18px] font-semibold text-white transition-colors hover:text-[#e8bd88]"
        >
          {item.label}
          <ArrowIcon className="text-brand-gold" />
        </SmartLink>
      </motion.div>
    );
  }

  return (
    <motion.div variants={itemVariants} className="border-b border-white/10">
      <div className="flex min-h-[52px] items-center justify-between">
        <SmartLink
          href={item.href}
          onClick={onClose}
          className="flex flex-1 items-center self-stretch text-[18px] font-semibold text-white transition-colors hover:text-[#e8bd88]"
        >
          {item.label}
        </SmartLink>

        <button
          type="button"
          aria-label={`${open ? 'Close' : 'Open'} ${item.label}`}
          aria-expanded={open}
          onClick={() => onToggle(item.label)}
          className="text-brand-gold flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
        >
          <ChevronIcon open={open} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4 pl-3">
              {item.children.map((child) =>
                child.children?.length ? (
                  <div key={child.label}>
                    <div className="mb-1 flex items-center gap-3">
                      <span className="bg-brand-gold h-0.5 w-4" />
                      <p className="text-brand-gold text-[14px] font-semibold">{child.label}</p>
                    </div>

                    {child.children.map((grandChild) => (
                      <SmartLink
                        key={grandChild.label}
                        href={grandChild.href}
                        onClick={onClose}
                        className="flex min-h-11 items-center justify-between pl-7 text-[15px] text-white/90 transition-colors hover:text-[#e8bd88]"
                      >
                        {grandChild.label}
                        {grandChild.href && <ArrowIcon className="text-brand-gold" />}
                      </SmartLink>
                    ))}
                  </div>
                ) : (
                  <SmartLink
                    key={child.label}
                    href={child.href}
                    onClick={onClose}
                    className="flex min-h-11 items-center justify-between text-[15px] text-white/90 transition-colors hover:text-[#e8bd88]"
                  >
                    {child.label}
                    <ArrowIcon className="text-brand-gold" />
                  </SmartLink>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
