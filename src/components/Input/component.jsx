import React from "react";
import { useId } from "react";

const ErrorIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-16 shrink-0"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v4M12 16h.01" />
  </svg>
);

const SuccessIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-16 shrink-0"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l3 3 5-6" />
  </svg>
);

const inputStyles = {
  default:
    "bg-white text-brand-blue border-brand-blue80 hover:border-brand-blue60 focus:border-support-focus",
  hover: "bg-white text-brand-blue border-brand-blue60",
  focus: "bg-white text-brand-blue border-support-focus",
  error: "bg-white text-brand-blue border-feedback-destructive",
  success: "bg-white text-brand-blue border-accent-green",
  disabled:
    "bg-brand-blue90 text-brand-blue40 border-brand-blue90 cursor-not-allowed",
};

const messageStyles = {
  error: "text-feedback-destructive",
  success: "text-accent-green",
};

function Input({
  label,
  status = "default",
  message,
  disabled = false,
  state = "default",
  ...rest
}) {
  const id = useId();

  const look = disabled ? "disabled" : status !== "default" ? status : state;

  return (
    <div className="flex flex-col gap-8 w-full">
      {label && (
        <label htmlFor={id} className="text-body-s font-medium text-brand-blue">
          {label}
        </label>
      )}

      <input
        id={id}
        disabled={disabled}
        aria-invalid={status === "error"}
        aria-describedby={message ? `${id}-message` : undefined}
        className={`w-full rounded-lg border-2 px-16 py-12 text-body-base
        placeholder:text-brand-blue60 outline-none transition-colors
        ${inputStyles[look]}`}
        {...rest}
      />
      {message && status !== "default" && (
        <p
          id={`${id}-message`}
          className={`flex items-center gap-8 text-body-s ${messageStyles[status]}`}
        >
          {status === "error" ? <ErrorIcon /> : <SuccessIcon />}
          {message}
        </p>
      )}
    </div>
  );
}

export default Input;
