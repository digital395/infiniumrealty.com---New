import { motion } from 'framer-motion';
import type { NavItem } from '@/data/navbar';
import SmartLink from './SmartLink';
import { ease } from './animation';

type Props = {
  item: NavItem;
  onClick: () => void;
  light?: boolean;
};

export default function DesktopLink({
  item,
  onClick,
  light = false,
}: Props) {
  return (
    <SmartLink
      href={item.href}
      onClick={onClick}
      className={`
        group relative inline-flex items-center
        px-2 py-2
        text-[16px] font-bold
        transition-colors duration-300
        ${
          light
            ? 'text-white hover:text-brand-gold'
            : 'text-brand-navy hover:text-brand-gold'
        }
      `}
    >
      <span>{item.label}</span>

      {/* Gold underline on hover */}
      <motion.span
        className="
          absolute bottom-1 left-2 right-2
          h-[2px]
          origin-left
          scale-x-0
          rounded-full
          bg-brand-gold
          group-hover:scale-x-100
        "
        transition={{
          duration: 0.3,
          ease,
        }}
      />
    </SmartLink>
  );
}