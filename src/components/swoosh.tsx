/** The orange and navy curve from the company letterhead. `below` is the colour it lands on. */
export function Swoosh({ below = "#fff", className = "" }: { below?: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true" className={`block h-[clamp(60px,10vw,150px)] w-full ${className}`}>
      <path fill="#f57c00" d="M0 70C240 0 470 20 720 78s480 60 720-26v98H0Z" />
      <path fill="#fff" d="M0 92C240 20 470 34 720 90s480 62 720-10v70H0Z" />
      <path fill={below} d="M0 100C240 30 470 42 720 98s480 60 720-8v60H0Z" />
    </svg>
  );
}
