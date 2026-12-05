import type { NavItem } from '@/data/navbar';
import DesktopLink from './DesktopLink';
import DesktopMegaMenu from './DesktopMegaMenu';
import DesktopDropdown from './DesktopDropdown';

type Props = {
  item: NavItem;
  openItem: string | null;
  onToggle: (label: string) => void;
  onOpen: (label: string | null) => void;
  onClose: () => void;
  duration?: number;
};

export default function DesktopNavigationItem({
  item,
  openItem,
  onToggle,
  onOpen,
  onClose,
  duration,
}: Props) {
  const open = openItem === item.label;

  if (!item.children?.length) {
    return (
      <div onMouseEnter={() => onOpen(null)}>
        <DesktopLink item={item} onClick={onClose} />
      </div>
    );
  }

  const shared = {
    item,
    open,
    onToggle: () => onToggle(item.label),
    onOpen: () => onOpen(item.label),
    onClose,
    duration,
  };

  return item.variant === 'mega-menu' ? (
    <DesktopMegaMenu {...shared} />
  ) : (
    <DesktopDropdown {...shared} />
  );
}
