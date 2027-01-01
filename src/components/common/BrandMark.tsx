interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 4C11.2 4 5 9.8 5 18.2c0 4.1 1.4 7.6 4 10.1l-2.3 6.2c-.25.68.42 1.32 1.08 1.02l6.1-2.7c1.9.6 4 .9 6.12.9 8.8 0 15-5.8 15-14.5C35 9.8 28.8 4 20 4Z"
        fill="#0D9488"
      />
      <path
        d="M13 25.5V15c0-1.66 1.34-3 3-3h8c1.66 0 3 1.34 3 3v11.5M13 25.5l5.2-4.5H27"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
