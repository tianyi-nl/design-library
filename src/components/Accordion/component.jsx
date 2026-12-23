import React from "react";
import { useId, useState } from "react";

const ChevronIcon = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`size-[20px] shrink-0 transition-transform ${
      open ? "rotate-180" : ""
    }`}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const headerStyles = {
  default:
    "bg-neutral-white hover:bg-brand-blue97 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-support-focus",
  hover: "bg-brand-blue97",
  focus: "bg-neutral-white ring-2 ring-inset ring-support-focus",
};

export function AccordionItem({
  title,
  open = false,
  onToggle,
  state = "default",
  children,
  bordered = true,
}) {
  const id = useId();

  return (
    <div
      className={`bg-neutral-white ${bordered ? "border-1 border-brand-blue80" : ""}`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className={`flex w-full cursor-pointer items-center justify-between gap-16
            px-16 py-16 text-left text-body-base text-brand-blue 
            transition-colors ${headerStyles[state]}`}
        >
          {title}
          <ChevronIcon open={open} />
        </button>
      </h3>

      {open && (
        <div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-button`}
          className="flex flex-col gap-16 px-24 pb-24 pt-8 text-body-base text-brand-blue
            [&_ul]:list-disc [&_ul]:pl-24 [&_ol]:list-decimal [&_ol]:pl-24"
        >
          {children}
        </div>
      )}
    </div>
  );
}



function Accordion({ items, defaultIndex = null }) {
  const [openIndex, setOpenIndex] = useState(defaultIndex);

  return (
    <div className="divide-y-1 divide-brand-blue80 overflow-hidden rounded-lg border-1 border-brand-blue80">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          bordered={false}
          open={index === openIndex}
          onToggle={() => setOpenIndex(index === openIndex ? null : index)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
}

export default Accordion;
