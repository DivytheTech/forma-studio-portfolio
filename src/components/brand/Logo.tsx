/**
 * FORMA mark: the letter F drawn as a floor plan — an outer wall with
 * two internal walls. Uses currentColor so it adapts to light and dark.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="none">
      <rect x="1.5" y="1.5" width="29" height="29" stroke="currentColor" strokeWidth="3" />
      <path d="M10 25V7h13M10 16h9" stroke="currentColor" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-[1.35rem] w-[1.35rem] shrink-0" />
      <span className="text-[1.375rem] leading-none font-[620] tracking-[-0.01em] [font-stretch:72%]">
        FORMA
      </span>
    </span>
  );
}
