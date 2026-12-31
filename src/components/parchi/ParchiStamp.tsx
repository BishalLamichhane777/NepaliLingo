import type { ReactNode } from 'react';

export type StampTone = 'confirmed' | 'stamp' | 'carbon' | 'marigold' | 'ink';

interface ParchiStampProps {
  tone?: StampTone;
  tilted?: boolean;
  className?: string;
  children: ReactNode;
}

const TONE_CLASSES: Record<StampTone, string> = {
  confirmed: 'text-confirmed bg-confirmed-tint',
  stamp: 'text-stamp bg-stamp-tint',
  carbon: 'text-carbon bg-carbon-tint',
  marigold: 'text-ink bg-marigold border-ink',
  ink: 'text-ink bg-paper',
};

export function ParchiStamp({
  tone = 'ink',
  tilted = false,
  className = '',
  children,
}: ParchiStampProps) {
  return (
    <span
      className={`parchi-stamp text-xs sm:text-[13px] ${TONE_CLASSES[tone]} ${tilted ? '-rotate-2' : ''} ${className}`}
    >
      {children}
    </span>
  );
}
