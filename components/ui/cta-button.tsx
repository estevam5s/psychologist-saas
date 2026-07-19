'use client';

import Link from 'next/link';
import { forwardRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface CTAButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  onClick?: () => void;
  icon?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-accent text-white shadow-card hover:bg-brand-mid hover:shadow-glow',
  secondary:
    'bg-white text-brand-mid border border-brand-mid/15 shadow-card hover:border-brand-accent/40 hover:text-brand-accent',
  ghost: 'text-brand-mid hover:bg-brand-light/60',
  outline:
    'bg-transparent text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-5 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
};

export const CTAButton = forwardRef<HTMLAnchorElement, CTAButtonProps>(
  (
    { children, variant = 'primary', size = 'md', href = '#', className, onClick, icon },
    ref
  ) => {
    return (
      <Link
        ref={ref}
        href={href}
        onClick={onClick}
        className={cn(
          'group inline-flex items-center justify-center gap-2 rounded-btn font-medium transition-all duration-300 will-change-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/50 focus-visible:ring-offset-2',
          variants[variant],
          sizes[size],
          className
        )}
      >
        {icon && (
          <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>
        )}
        {children}
      </Link>
    );
  }
);

CTAButton.displayName = 'CTAButton';
