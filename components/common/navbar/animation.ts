export const ease = [0.22, 1, 0.36, 1] as const;

export const menuVariants = {
  hidden: { opacity: 0, y: -14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease, staggerChildren: 0.05 },
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.22, ease } },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
};

export const drawerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { duration: 0.4, ease, staggerChildren: 0.04, delayChildren: 0.12 },
  },
  exit: { x: "100%", transition: { duration: 0.3, ease } },
};

export const dropdownVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.18, ease } },
};
