interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
}

export function SectionHeading({
  title,
  subtitle,
  tone = 'light',
}: SectionHeadingProps) {
  const titleColor = tone === 'dark' ? 'text-white' : 'text-surface-dark';
  const subtitleColor = tone === 'dark' ? 'text-accent' : 'text-ink-secondary';

  return (
    <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
      <h2
        className={`text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[44px] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base ${subtitleColor}`}>{subtitle}</p>
      )}
    </div>
  );
}
