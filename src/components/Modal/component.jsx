import { useEffect, useId } from "react";
import Button from "../Button/component";

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className="size-24"
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const cardWidths = {
  responsive: "w-full max-w-[480px]",
  desktop: "w-full max-w-[480px]",
  mobile: "w-full max-w-[320px]",
};

const buttonRows = {
  responsive: "flex-col md:flex-row md:justify-end",
  desktop: "flex-row justify-end",
  mobile: "flex-col",
};

// The white card only: can be placed anywhere
export function ModalCard({
  title,
  description,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  onClose,
  layout = "responsive", // "responsive" | "desktop" | "mobile"
}) {
  const id = useId();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      className={`relative flex flex-col gap-16 rounded-lg bg-white p-24 shadow-xl ${cardWidths[layout]}`}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-16 top-16 cursor-pointer rounded-md text-brand-blue
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus"
      >
        <CloseIcon />
      </button>

      <h2 id={`${id}-title`} className="pr-40 text-heading-xs text-brand-blue">
        {title}
      </h2>

      <p id={`${id}-description`} className="text-body-s text-brand-blue">
        {description}
      </p>

      <div className={`flex items-stretch gap-8 ${buttonRows[layout]}`}>
        {secondaryLabel && (
          <Button title={secondaryLabel} variant="tertiary" onClick={onSecondary} />
        )}
        {primaryLabel && <Button title={primaryLabel} onClick={onPrimary} />}
      </div>
    </div>
  );
}

// The real modal: overlay + Escape key + the card
function Modal({ open, onClose, ...cardProps }) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-blue/70 p-16"
      onClick={onClose}
    >
      <ModalCard onClose={onClose} {...cardProps} />
    </div>
  );
}

export default Modal;