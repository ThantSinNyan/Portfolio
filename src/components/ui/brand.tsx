export function Brand({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="56"
      height="32"
      viewBox="0 0 70 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 8h20v6h-7v20h-6V14H3z" fill="currentColor" />
      <path
        d="M28 8h17v6H30v4h10l5 5v6l-5 5H23v-6h16v-5H28l-5-5v-5z"
        fill="currentColor"
      />
      <path d="M48 34V8h6l10 16V8h6v26h-6L54 18v16z" fill="currentColor" />
      <path d="M3 2h13v3H3z" fill="#E5565A" />
      <path d="M23 2h17v3H23z" fill="#4A90E2" />
      <path d="M48 2h16v3H48z" fill="#F28B3C" />
    </svg>
  );
}
