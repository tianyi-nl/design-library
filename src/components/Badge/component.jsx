import React from "react";

// Icons: one for each variant. All use currentColor, so the wrapper sets the colour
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

const WarningIcon = ({ className }) => (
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

const ErrorIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="8.5,3 15.5,3 21,8.5 21,15.5 15.5,21 8.5,21 3,15.5 3,8.5" />
    <path d="M12 8v5M12 16h.01" />
  </svg>
);

const variants = {
  info: {
    badge: "bg-support-blue80 text-brand-blue",
    accent: "text-support-focus",
    Icon: InfoIcon,
  },

  success: {
    badge: "bg-support-green80 text-brand-blue",
    accent: "text-accent-green",
    Icon: SuccessIcon,
  },
  warning: {
    badge: "bg-support-orange80 text-brand-blue",
    accent: "text-support-orange",
    Icon: WarningIcon,
  },
  error: {
    badge: "bg-feedback-destructive90 text-brand-blue",
    accent: "text-feedback-destructive",
    Icon: ErrorIcon,
  },
  neutral: {
    badge: "bg-brand-blue90 text-brand-blue",
    accent: "text-brand-blue40",
    Icon: InfoIcon,
  },
};




function Badge({label,variant="info",indicator = "dot"}) {
    const { badge, accent, Icon} = variants[variant]
  return (
    <span
      className={`inline-flex items-center gap-8 rounded-full px-8 py-2
        text-body-base font-medium ${badge}`}
    >
      {indicator !== "none" && (
        <span className={`flex shrink-0 items-center justify-center ${accent}`}>
          {indicator === "dot" ? (
            <span className="size-[10px] rounded-full bg-current" />
          ) : (
            <Icon className="size-[20px]" />
          )}
        </span>
      )}
      {label}
    </span>
  );
}

export default Badge;
