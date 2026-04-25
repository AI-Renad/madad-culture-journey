// Simple geometric "diamond/arrow" logo inspired by the reference mark
const Logo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M32 4 L60 22 L32 40 L4 22 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    <path d="M32 24 L52 38 L32 52 L12 38 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" opacity="0.85" />
    <circle cx="32" cy="22" r="2.5" fill="currentColor" />
  </svg>
);
export default Logo;
