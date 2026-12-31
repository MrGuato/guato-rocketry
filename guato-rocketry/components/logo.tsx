const mark =
  "M54.95 58.05L54.80 55.10L54.55 52.15L54.20 49.20L53.74 46.25L53.18 43.30L52.52 40.35L51.74 37.40L51.03 35.00L32.00 35.00L32.00 44.00L44.77 44.00L45.15 46.10L45.40 48.07L45.55 50.03L45.60 52.00L18.40 52.00L18.45 50.03L18.60 48.07L18.85 46.10L19.11 44.62L19.54 42.66L19.94 41.18L20.57 39.22L21.12 37.74L21.96 35.77L22.67 34.30L23.47 32.83L24.35 31.35L25.33 29.88L26.40 28.40L27.59 26.93L28.91 25.45L30.37 23.98L32.00 22.50L46.04 22.50L44.60 19.70L42.93 16.75L41.12 13.80L39.81 11.83L37.71 8.88L36.19 6.92L33.75 3.97L32.00 2.00L29.41 4.95L27.04 7.90L24.87 10.85L23.53 12.82L22.26 14.78L20.50 17.73L18.38 21.67L16.51 25.60L14.88 29.53L13.46 33.47L12.26 37.40L11.25 41.33L10.43 45.27L9.80 49.20L9.36 53.13L9.09 57.07L9.00 61.00L55.00 61.00Z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="8 1 48 61" className={className} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d={mark} />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3 font-display text-lg font-medium tracking-tight">
      <LogoMark className="h-8" />
      Guato Rocketry
    </span>
  );
}
