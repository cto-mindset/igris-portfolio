export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="igris.uz"
      className="shrink-0"
    >
      <path
        d="M16 3.5 27.5 16 16 28.5 4.5 16Z"
        stroke="currentColor"
        strokeOpacity=".9"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M16 9.5v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="9.5" r="2" className="fill-accent" />
    </svg>
  )
}
