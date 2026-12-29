import React from 'react'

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

function Tooltip({ title, description, dismissible = true, onClose }) {
  return (
    <div
      role="tooltip"
      className="relative flex w-full items-start gap-12 rounded-md bg-brand-blue
        px-12 py-8 text-body-base text-brand-white"
    >
      {/* The arrow: a rotated square, half outside the top edge */}
      <span
        aria-hidden="true"
        className="absolute -top-[4px] left-1/2 size-[8px] -translate-x-1/2 rotate-45 bg-brand-blue"
      />

      <div className="flex flex-1 flex-col gap-4">
        {title && <p className="font-semibold">{title}</p>}
        <p className='text-body-s'>{description}</p>
      </div>

      {dismissible && (
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="shrink-0 cursor-pointer rounded-sm text-brand-blue60 hover:text-brand-white
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-support-focus"
        >
          <CloseIcon className="size-[20px]" />
        </button>
      )}
    </div>
  );
}

export default Tooltip;