// Layout classes every chip uses (no colours here)
export const chipBase = `inline-flex h-[40px] cursor-pointer items-center gap-8 rounded-lg border-2 px-12 px-8
  text-body-s outline-none transition-colors`;

// The white chip's looks
export const outlinedStyles = {
  default: `bg-neutral-white border-brand-blue90 text-brand-blue30
    hover:border-brand-blue80 hover:text-brand-blue10
    focus-visible:border-support-focus focus-visible:text-brand-blue20
    active:border-brand-blue60 active:text-brand-blue10`,
  hover: "bg-neutral-white border-brand-blue90 text-brand-blue30",
  pressed: "bg-neutral-white border-brand-blue60 text-brand-blue10",
  focus: "bg-neutral-white border-support-focus text-brand-blue20",
};

// The grey chip's looks
export const filledStyles = {
  default: `bg-brand-blue90 border-transparent text-brand-blue
    hover:border-brand-blue80
    focus-visible:border-support-focus
    active:border-brand-blue70`,
  hover: "bg-brand-blue90 border-brand-blue80 text-brand-blue",
  pressed: "bg-brand-blue90 border-brand-blue60 text-brand-blue",
  focus: "bg-brand-blue90 border-support-focus text-brand-blue",
};