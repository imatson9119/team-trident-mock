export function TridentMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Three tines */}
      <path
        d="M24 4v22M24 8l-4 4M24 8l4 4"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M12 10v8c0 4.5 3 8 8 8M36 10v8c0 4.5-3 8-8 8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M12 10l-3.5 3.5M12 10l3.5 3.5M36 10l-3.5 3.5M36 10l3.5 3.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Shaft dissolving into waves */}
      <path
        d="M24 26v8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M8 38c4-3 8 3 12 0s8 3 12 0 8 3 8 0"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M12 44c4-3 8 3 12 0s8 3 12 0"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName = "text-current-400",
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <TridentMark className={`h-9 w-9 ${markClassName}`} />
      <span className="font-display text-lg font-bold tracking-tight leading-none">
        TEAM
        <span className="block text-current-400">TRIDENT</span>
      </span>
    </span>
  );
}
