import { motion } from 'framer-motion';
import { ease } from './animation';

export default function ChevronIcon({
  open,
  className = '',
}: {
  open: boolean;
  className?: string;
}) {
  return (
    <motion.svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.25, ease }}
      aria-hidden="true"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
