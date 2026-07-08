import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl font-medium ' +
  'transition-[transform,background-color,opacity] duration-200 active:scale-[0.98] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-night-900 ' +
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100';

const variants: Record<Variant, string> = {
  primary:
    'bg-blush-500 text-white shadow-lg shadow-blush-500/30 hover:bg-blush-400',
  secondary: 'bg-night-700 text-white hover:bg-night-700/80',
  ghost: 'bg-transparent text-blush-300 hover:bg-white/5',
};

// Keep primary actions comfortably tappable (>= 48px) per the design rules.
const sizes: Record<Size, string> = {
  md: 'min-h-12 px-5 text-sm',
  lg: 'min-h-14 px-6 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'lg',
      fullWidth = false,
      type = 'button',
      className,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        base,
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    />
  ),
);

Button.displayName = 'Button';
