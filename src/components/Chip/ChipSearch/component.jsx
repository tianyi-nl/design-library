import { chipBase, outlinedStyles } from "../chipStyles";

function SearchIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M13 13l4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChipSearch({
  label,
  onClick,
  state = "default", // "default" | "hover" | "pressed" | "focus" (for documentation)
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${chipBase} ${outlinedStyles[state]}`}
    >
      <SearchIcon className="shrink-0" />
      <span>{label}</span>
    </button>
  );
}