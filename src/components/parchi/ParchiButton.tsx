import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ParchiButtonVariant = 'primary' | 'secondary' | 'duplicate' | 'danger';

interface ParchiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ParchiButtonVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ParchiButtonVariant, string> = {
  primary:
    'bg-carbon text-paper border border-carbon hover:bg-ink hover:border-ink disabled:bg-rule-strong disabled:border-rule-strong disabled:text-paper',
  secondary:
    'bg-paper text-ink border border-ink hover:bg-carbon-tint disabled:opacity-50',
  duplicate:
    'bg-duplicate text-ink border border-ink hover:bg-duplicate-tint disabled:opacity-50',
  danger:
    'bg-stamp text-paper border border-stamp hover:bg-ink hover:border-ink disabled:opacity-50',
};

export function ParchiButton({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...rest
}: ParchiButtonProps) {
  return (
    <button
      type={type}
      className={`touch-target inline-flex items-center justify-center gap-2 rounded-[2px] px-4 py-2.5 text-[15px] font-semibold tracking-[0.01em] transition-colors cursor-pointer disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
