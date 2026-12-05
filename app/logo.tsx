export function Logo({ className = "", light = false, href = "#home" }: { className?: string; light?: boolean; href?: string }) {
  return (
    <a href={href} aria-label="mashi home" className={`inline-flex items-end font-logo leading-none ${light ? "text-white" : "text-[#34C759]"} ${className}`}>
      <span className="text-[1.9em] font-extrabold tracking-tight">mashi</span>
      <svg viewBox="0 0 24 24" className="-ml-[0.9em] mb-[0.55em] h-[1.1em] w-[1.1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M8 2v5a3 3 0 0 0 6 0V2M11 2v20" transform="rotate(30 12 12) translate(3 0)" />
      </svg>
    </a>
  );
}
