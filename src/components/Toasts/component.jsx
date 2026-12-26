import React from "react";

const CloseIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className={className}
  >
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const sizes = {
  responsive: "py-12 md:py-12 text-body-base",
  large: "py-12 text-[16px]",
  small: "py-12 text-[14px]",
};

function Toasts({
  message,
  icon,
  action,
  onAction,
  dismissible = false,
  onClose,
  size = "responsive",
}) {
  return (
    <div
      role="status"
      className={`flex w-full items-center gap-12 rounded-md bg-neutral-grey px-16
        text-neutral-white shadow-lg ${sizes[size]}`}
    >
      {icon && (
        <span className="size-[20px] shrink-0 [&>svg]:size-full">{icon}</span>
      )}

      <p className="flex-1">{message}</p>

      {action && (
        <button
          type="button"
          onClick={onAction}
          className="shrink-0 cursor-pointer rounded-sm border-l border-neutral-grey30 pl-16
            font-medium hover:underline
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus"
        >
          {action}
        </button>
      )}

      {dismissible && (
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="shrink-0 cursor-pointer rounded-sm text-neutral-grey60 hover:text-neutral-white
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus"
        >
          <CloseIcon className="size-[20px]" />
        </button>
      )}
    </div>
  );
}

export default Toasts;
