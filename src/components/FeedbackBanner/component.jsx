import React from "react";
const InfoIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);

const SuccessIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l3 3 5-6" />
  </svg>
);

const AlertIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4M12 16h.01" />
  </svg>
);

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

const variants = {
  info: {
    box: "bg-support-blue80",
    accent: "text-support-focus",
    Icon: InfoIcon,
  },
  success: {
    box: "bg-support-green80",
    accent: "text-accent-green",
    Icon: SuccessIcon,
  },
  warning: {
    box: "bg-support-orange80",
    accent: "text-support-orange",
    Icon: AlertIcon,
  },
  error: {
    box: "bg-feedback-destructive90",
    accent: "text-feedback-destructive",
    Icon: AlertIcon,
  },
  neutral: {
    box: "bg-brand-blue97",
    accent: "text-brand-blue40",
    Icon: InfoIcon,
  },
};

function FeedbackBanner({
  variant = "info",
  title,
  description,
  action,
  onAction,
  dismissible = true,
  onClose,
}) {
  const { box, accent, Icon } = variants[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex items-start gap-8 rounded-md px-12 py-12 text-body-s text-brand-blue ${box}`}
    >
      <Icon className={`size-[24px] shrink-0 ${accent}`} />

      <div className="flex flex-1 flex-col gap-8">
        {title && <p className="font-semibold">{title}</p>}
        {description && <p>{description}</p>}
        {action && (
          <button
            type="button"
            onClick={onAction}
            className={`mt-4 w-fit cursor-pointer rounded-sm font-medium hover:underline
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus ${accent}`}
          >
            {action}
          </button>
        )}
      </div>

      {dismissible && (
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className={`shrink-0 cursor-pointer rounded-sm
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus ${accent}`}
        >
          <CloseIcon className="size-[20px]" />
        </button>
      )}
    </div>
  );
}
export default FeedbackBanner;
