import { chipBase, outlinedStyles, filledStyles } from "../chipStyles";

function CloseIcon({ className = "" }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 6l8 8M14 6l-8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// group (off / on) -> state (default / hover / pressed / focus)
const dismissStyles = {
  off: outlinedStyles,
  on: filledStyles,
};

export function ChipDismiss({
  label,
  selected = false,
  onToggle,
  state = "default", // "default" | "hover" | "pressed" | "focus" (for documentation)
}) {
  const group = selected ? "on" : "off";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`${chipBase} ${dismissStyles[group][state]}`}
    >
      <span className={selected ? "font-medium" : ""}>{label}</span>
      {selected && <CloseIcon className="shrink-0" />}
    </button>
  );
}