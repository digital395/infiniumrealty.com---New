import Link from 'next/link';
import type { ReactNode } from 'react';

function isExternalLink(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function SmartLink({
  href,
  children,
  onClick,
  className,
}: {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  if (!href) {
    return (
      <span aria-disabled="true" className={`${className ?? ''} cursor-not-allowed opacity-50`}>
        {children}
      </span>
    );
  }

  if (isExternalLink(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
