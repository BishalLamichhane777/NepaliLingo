import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

export function Section({
  id,
  className = 'bg-surface',
  containerClassName = '',
  children,
}: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className={`mx-auto max-w-[1140px] px-4 md:px-6 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}
