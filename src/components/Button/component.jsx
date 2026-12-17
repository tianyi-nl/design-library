const sizes = {
  responsive: "px-12 py-10 md:px-16 md:py-12 text-body-base",
  small: "px-12 py-10 text-body-base",
  large: "px-16 py-12 text-body-base",
};

const iconSizes = {
  responsive: "size-[16px] md:size-[20px]",
  small: "size-[16px]",
  large: "size-[20px]",
};

const styles = {
  primary: {
    default:
      "bg-brand-yellow text-brand-blue border-transparent hover:bg-brand-yellow20 active:bg-brand-yellow40",
    hover: "bg-brand-yellow20 text-brand-blue border-transparent",
    pressed: "bg-brand-yellow40 text-brand-blue border-transparent",
    focus:
      "bg-brand-yellow text-brand-blue border-transparent ring-2 ring-support-focus ring-offset-2",
    disabled: "bg-brand-blue90 text-brand-blue60 border-transparent",
  },
  secondary: {
    default:
      "bg-brand-blue text-brand-white border-transparent hover:bg-brand-blue10 active:bg-brand-blue30",
    hover: "bg-brand-blue10 text-brand-white border-transparent",
    pressed: "bg-brand-blue30 text-brand-white border-transparent",
    focus:
      "bg-brand-blue text-brand-white border-transparent ring-2 ring-support-focus ring-offset-2",
    disabled: "bg-brand-blue90 text-brand-blue60 border-transparent",
  },
  tertiary: {
    default:
      "bg-brand-white text-brand-blue border-brand-blue80 hover:bg-brand-blue90 hover:border-brand-blue60 active:bg-brand-blue90 active:border-brand-blue50",
    hover: "bg-brand-blue90 text-brand-blue border-brand-blue60",
    pressed: "bg-brand-blue90 text-brand-blue border-brand-blue50",
    focus:
      "bg-brand-white text-brand-blue border-brand-blue80 ring-2 ring-support-focus ring-offset-2",
    disabled: "bg-brand-white text-brand-blue60 border-brand-blue80",
  },
};

function Button({
  title,
  onClick,
  variant = "primary",
  size = "responsive",
  icon,
  disabled = false,
  state = "default",
}) {
  const look = disabled ? "disabled" : state;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-8 rounded-lg border-2
        transition-colors cursor-pointer disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus focus-visible:ring-offset-2
        ${sizes[size]} ${styles[variant][look]}`}
    >
      {icon && (
        <span className={`${iconSizes[size]} [&>svg]:size-full`}>{icon}</span>
      )}
      {title}
    </button>
  );
}

export default Button;