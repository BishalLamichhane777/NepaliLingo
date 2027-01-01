interface PlatformIconProps {
  name: string;
  iconSrc: string;
}

export function PlatformIcon({ name, iconSrc }: PlatformIconProps) {
  return (
    <div
      role="img"
      aria-label={name}
      title={name}
      className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/12 bg-white/[0.06] p-2.5 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.11]"
    >
      <img src={iconSrc} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
    </div>
  );
}
