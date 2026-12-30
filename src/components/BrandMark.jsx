export function LockverseLogo({ darkText = true, compact = false, size }) {
  const resolvedSize = size || (compact ? "sm" : "md");
  const iconBox =
    resolvedSize === "lg"
      ? "h-14 w-14 sm:h-16 sm:w-16 rounded-2xl border-lime/40 shadow-[0_0_24px_-6px_rgba(201,243,29,0.45)]"
      : resolvedSize === "md"
        ? "h-11 w-11 rounded-xl border-cobalt/40"
        : "h-10 w-10 rounded-xl border-cobalt/40";

  const titleClass =
    resolvedSize === "lg"
      ? "text-2xl sm:text-3xl"
      : resolvedSize === "md"
        ? "text-xl"
        : "text-lg sm:text-xl";

  const subClass =
    resolvedSize === "lg"
      ? "text-[11px] tracking-[0.22em] mt-0.5"
      : "text-[10px] tracking-[0.18em]";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className={`overflow-hidden border bg-carbon shrink-0 ${iconBox}`}>
        <img
          src="/images/logo.jpg"
          alt="Lockverse emblem"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="leading-none">
        <span
          className={`block font-display font-bold tracking-tight ${titleClass} ${
            darkText ? "text-carbon" : "text-white"
          }`}
        >
          LOCK<span className={darkText ? "text-cobalt" : "text-lime"}>VERSE</span>
        </span>
        <span
          className={`block font-mono font-bold uppercase ${subClass} ${
            darkText ? "text-cobalt/75" : "text-cobalt-bright"
          }`}
        >
          EMI ASSET OS
        </span>
      </div>
    </div>
  );
}

export function KeyGlyph({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10" fill="#C9F31D" />
      <circle cx="12" cy="12" r="7" fill="none" stroke="#2563EB" strokeWidth="1.5" />
      <path
        d="M12 7.2a2.5 2.5 0 0 0-1.25 4.65L10.1 16.5h3.8l-.65-4.65A2.5 2.5 0 0 0 12 7.2Z"
        fill="#172554"
      />
    </svg>
  );
}
