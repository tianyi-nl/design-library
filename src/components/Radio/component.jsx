import { useId } from "react";

const sizes = {
  responsive: {
    box: "size-[24px] md:size-[32px]",
    dot: "size-[8px] md:size-[12px]",
    gap: "gap-8 md:gap-12",
    text: "text-body-base",
  },
  large: {
    box: "size-[32px]",
    dot: "size-[12px]",
    gap: "gap-12",
    text: "text-body-base",
  },
  small: {
    box: "size-[24px]",
    dot: "size-[8px]",
    gap: "gap-12",
    text: "text-body-base",
  },
};
const boxStyles = {
  default: `bg-white border-brand-blue70 text-transparent
    group-hover:border-brand-blue60
    peer-checked:bg-brand-yellow peer-checked:border-brand-yellow peer-checked:text-brand-blue
    group-hover:peer-checked:bg-brand-yellow20 group-hover:peer-checked:border-brand-yellow20
    peer-focus-visible:ring-2 peer-focus-visible:ring-support-focus peer-focus-visible:ring-offset-2`,

  hover: `bg-white border-brand-blue60 text-transparent
    peer-checked:bg-brand-yellow20 peer-checked:border-brand-yellow20 peer-checked:text-brand-blue`,

  focus: `bg-white border-brand-blue70 text-transparent ring-2 ring-support-focus ring-offset-2
    peer-checked:bg-brand-yellow peer-checked:border-brand-yellow peer-checked:text-brand-blue`,

  error: `bg-white border-feedback-destructive text-transparent
    peer-checked:bg-brand-yellow peer-checked:border-feedback-destructive peer-checked:text-brand-blue`,

  disabled: `bg-brand-blue90 border-brand-blue80 text-transparent
    peer-checked:bg-brand-blue80 peer-checked:border-brand-blue80 peer-checked:text-brand-blue60`,
};


function Radio({
  label,
  helpText,
  size = "responsive",
  error = false,
  disabled = false,
  state = "default",
  ...rest
}) {
  const id = useId();
  const look = disabled ? "disabled" : error ? "error" : state;

  return (
    <label
      className={`group inline-flex items-start ${sizes[size].gap} ${
        disabled ? "cursor-not-allowed" : "cursor-pointer"
      }`}
    >
      <input
        type="radio"
        disabled={disabled}
        aria-invalid={error}
        aria-describedby={helpText ? `${id}-help` : undefined}
        className="peer sr-only"
        {...rest}
      />

      <span
        className={`flex shrink-0 items-center justify-center rounded-full border-2
          transition-colors ${sizes[size].box} ${boxStyles[look]}`}
      >
        <span className={`rounded-full bg-current ${sizes[size].dot}`} />
      </span>

      {(label || helpText) && (
        <span
          className={`flex flex-col ${sizes[size].text} text-brand-blue peer-disabled:text-brand-blue60`}
        >
          {label && <span className="font-medium">{label}</span>}
          {helpText && (
            <span
              id={`${id}-help`}
              className="text-brand-blue30 peer-disabled:text-brand-blue60"
            >
              {helpText}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
export default Radio