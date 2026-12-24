import { Fragment, useState } from "react";
import Checkbox from "./component";

// The four columns of the design
const columns = [
  { checked: false, size: "large" },
  { checked: false, size: "small" },
  { checked: true, size: "large" },
  { checked: true, size: "small" },
];

// The rows of the design: the name and the extra props
const rows = [
  { name: "Default", props: {} },
  { name: "Hover", props: { state: "hover" } },
  { name: "Focus", props: { state: "focus" } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Error", props: { error: true }, uncheckedOnly: true },
];

function CheckboxDocumentation() {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col">
      <span className="font-semibold">Design</span>

      <div className="grid grid-cols-[100px_repeat(4,auto)] items-center justify-start gap-x-96 gap-y-48">
        {/* Header row 1 */}
        <span />
        <span className="col-span-2 font-semibold">Unchecked</span>
        <span className="col-span-2 font-semibold">Checked</span>

        {/* Header row 2 */}
        <span />
        <span className="text-neutral-grey">Large</span>
        <span className="text-neutral-grey">Small</span>
        <span className="text-neutral-grey">Large</span>
        <span className="text-neutral-grey">Small</span>

        {/* One row per state */}
        {rows.map((row) => (
          <Fragment key={row.name}>
            <span className="text-neutral-grey">{row.name}</span>

            {columns.map((column) =>
              row.uncheckedOnly && column.checked ? (
                <span key={`${column.checked}-${column.size}`} />
              ) : (
                <Checkbox
                  key={`${column.checked}-${column.size}`}
                  label="Label"
                  helpText="Help text"
                  size={column.size}
                  defaultChecked={column.checked}
                  {...row.props}
                />
              )
            )}
          </Fragment>
        ))}

        {/* Interaction: one more row in the same grid */}
        <span className="self-start text-neutral-grey">Interaction</span>
        <div className="col-span-4 flex flex-col items-start gap-16">
          <Checkbox
            label="I accept the terms"
            helpText="Click the box or the text"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
          />

          <span className="text-neutral-grey">
            The checkbox is {agreed ? "checked" : "unchecked"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default CheckboxDocumentation;