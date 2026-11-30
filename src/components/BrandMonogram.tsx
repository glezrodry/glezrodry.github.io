interface BrandMonogramProps {
  className?: string;
}

export function BrandMonogram({ className = 'h-9 w-9' }: BrandMonogramProps) {
  return (
    <img
      src="/gr-logo.png"
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`${className} object-contain select-none`}
    />
  );
}
