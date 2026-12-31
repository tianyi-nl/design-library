import { useEffect, useRef, useState } from "react";
import { chipBase, outlinedStyles, filledStyles } from "../chipStyles";

function ChevronIcon({ className = "" }) {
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
        d="M5 8l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// group (empty / selected) -> look (default / hover / pressed / focus / open)
const selectStyles = {
  empty: {
    ...outlinedStyles,
    open: "bg-white border-brand-blue60 text-brand-blue10",
  },
  selected: {
    ...filledStyles,
    open: "bg-brand-blue90 border-brand-blue60 text-brand-blue",
  },
};

export function ChipSelect({
  label,
  value,
  options = [],
  onChange,
  icon,
  state = "default", // "default" | "hover" | "focus" | "open" (for documentation)
}) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const isOpen = state === "open" || open;
  const look = isOpen ? "open" : state;
  const selected = Boolean(value);
  const group = selected ? "selected" : "empty";
  const showLabel = !selected || !icon;

  // Close on outside click and on Escape, only while the menu is open
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event) {
      if (!wrapperRef.current.contains(event.target)) setOpen(false);
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative inline-block">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setOpen((current) => !current)}
        className={`${chipBase} ${selectStyles[group][look]}`}
      >
        {icon && <span className="shrink-0">{icon}</span>}

        <span className="flex gap-4">
          {showLabel && (
            <span className={selected ? "text-brand-blue30" : ""}>{label}</span>
          )}
          {selected && <span className="font-medium">{value}</span>}
        </span>

        <ChevronIcon
          className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute left-1/2 top-full z-10 mt-4 w-[220px] -translate-x-1/2
            rounded-md border-1 border-brand-blue90 bg-white py-4 shadow-lg"
        >
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === value}
              onClick={() => {
                onChange?.(option);
                setOpen(false);
              }}
              className={`block w-full cursor-pointer px-16 py-12 text-left text-body-s
                text-brand-blue hover:bg-brand-blue97 ${
                  option === value ? "font-medium" : ""
                }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
