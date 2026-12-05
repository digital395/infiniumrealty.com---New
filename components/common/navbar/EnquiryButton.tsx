import ArrowIcon from './ArrowIcon';
import { navbarData } from '@/data/navbar';

export default function EnquiryButton({
  onEnquiry,
  className = '',
}: {
  onEnquiry: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onEnquiry}
      aria-label={navbarData.enquiry.ariaLabel}
      className={`group bg-brand-gold inline-flex items-center justify-center gap-3 font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70] ${className}`}
    >
      <span>Enquire with us</span>
      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}
