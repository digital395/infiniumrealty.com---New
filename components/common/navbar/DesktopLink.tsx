import { motion } from 'framer-motion';
import type { NavItem } from '@/data/navbar';
import SmartLink from './SmartLink';
import { ease } from './animation';
import { navLinkClass } from './constants';

export default function DesktopLink({ item, onClick }: { item: NavItem; onClick: () => void }) {
  return (
    <SmartLink href={item.href} onClick={onClick} className={navLinkClass}>
      {item.label}
      <motion.span
        className="absolute bottom-1 left-0 h-0.5 w-full origin-left bg-[#c18a45]"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3, ease }}
      />
    </SmartLink>
  );
}
