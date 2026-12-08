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
  default:
    "bg-brand-yellow text-brand-blue hover:bg-brand-yellow20 active:bg-brand-yellow40",
  hover: "bg-brand-yellow20 text-brand-blue",
  pressed: "bg-brand-yellow40 text-brand-blue",
  focus:
    "bg-brand-yellow text-brand-blue ring-2 ring-support-focus ring-offset-2",
  disabled: "bg-brand-blue90 text-brand-blue60",
};

function Button({
  title,
  onClick,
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
      className={`inline-flex items-center justify-center gap-8 rounded-lg
        transition-colors cursor-pointer disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus focus-visible:ring-offset-2
        ${sizes[size]} ${styles[look]}`}
    >
      {icon && (
        <span className={`${iconSizes[size]} [&>svg]:size-full`}>{icon}</span>
      )}
      {title}
    </button>
  );
}

export default Button;
