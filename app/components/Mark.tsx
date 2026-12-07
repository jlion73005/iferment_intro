export default function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden
    >
      <circle cx="24" cy="24" r="21.5" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="24" cy="24" r="14.5" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <circle cx="24" cy="24" r="7.5" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <circle cx="33" cy="14" r="1.6" fill="currentColor" />
      <circle cx="13.5" cy="31" r="1" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
