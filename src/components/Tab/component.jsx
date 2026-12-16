import React from "react";
import { useState } from "react";

const textStyles = {
  default: {
    active: "text-brand-blue",
    inactive: "text-brand-blue40 hover: text-brand-blue20",
  },
  hover: {
    active: "text-brand-blue",
    inactive: "text-brand-blue20",
  },
  focus: {
    active: "text-brand-blue",
    inactive: "text-brand-blue40",
  },
};

const lineStyles = {
  default: {
    active: " h-[2px] bg-brand-blue60 group-hover:bg-brand-blue60",
    inactive: " h-[1px] bg-brand-blue80 group-hover:bg-brand-blue70",
  },
  hover: {
    active: " h-[2px] bg-brand-blue60 ",
    inactive: " h-[1px] bg-brand-blue70 ",
  },
  focus: {
    active: "hidden",
    inactive: "hidden",
  },
};

const forcedFocus = "ring-2 ring-inset ring-support-focus rounded-md";

export function Tab({
  label,
  icon,
  active = false,
  state = "default",
  className = "",
  ...rest
}) {
  const group = active ? "active" : "inactive";
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={`group relative inline-flex items-center justify-center gap-8
        px-32 py-12 text-body-base font-medium cursor-pointer outline-none
        transition-colors
        focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-support-focus focus-visible:rounded-md
        ${state === "focus" ? forcedFocus : ""}
        ${textStyles[state][group]} ${className}`}
      {...rest}
    >
      {icon && <span className="size-[20px] [&>svg]:size-full">{icon}</span>}
      {label}

      <span
        className={`absolute inset-x-0 bottom-0 group-focus-visible:hidden
          ${lineStyles[state][group]}`}
      />
    </button>
  );
}

function Tabs({ tabs, defaultIndex = 0 }) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  return (
    <div className="flex flex-col gap-24">
      <div role="tablist" className="flex">
        {tabs.map((tab, index) => (
          <Tab
            key={tab.label}
            label={tab.label}
            icon={tab.icon}
            active={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className="flex-1"
          />
        ))}
      </div>

      <div role="tabpanel" className="text-body-base text-brand-blue">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
}

export default Tabs;