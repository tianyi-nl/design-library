import { Fragment } from "react";
import Button from "./component";

const FrameIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" />
  </svg>
);

const rows = [
  { name: "Default", props: {} },
  { name: "Hover", props: { state: "hover" } },
  { name: "Pressed", props: { state: "pressed" } },
  { name: "Focus", props: { state: "focus" } },
  { name: "Disabled", props: { disabled: true } },
];

const variants = ["primary", "secondary", "tertiary"];
const sizeList = ["large", "small"];

function ButtonDocumentation() {
  return (
    <div className="grid grid-cols-[100px_repeat(6,auto)] items-center justify-start gap-x-64 gap-y-24">
      {/* Header row 1: variant names, each spanning two columns */}
      <span />
      {variants.map((variant) => (
        <span key={variant} className="col-span-2 font-semibold capitalize">
          {variant}
        </span>
      ))}

      {/* Header row 2: Large / Small under each variant */}
      <span />
      {variants.flatMap((variant) =>
        sizeList.map((size) => (
          <span key={`${variant}-${size}`} className="text-neutral-grey capitalize">
            {size}
          </span>
        ))
      )}

      {/* One row per state */}
      {rows.map(({ name, props }) => (
        <Fragment key={name}>
          <span className="text-neutral-grey">{name}</span>
          {variants.flatMap((variant) =>
            sizeList.map((size) => (
              <div key={`${variant}-${size}`}>
                <Button
                  title="Label"
                  variant={variant}
                  size={size}
                  icon={<FrameIcon />}
                  {...props}
                />
              </div>
            ))
          )}
        </Fragment>
      ))}
    </div>
  );
}

export default ButtonDocumentation;