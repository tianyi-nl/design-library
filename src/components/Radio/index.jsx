import { Fragment, useState } from "react";
import Radio from "./component";

// The four columns of the design
const columns = [
  { checked: false, size: "large" },
  { checked: false, size: "small" },
  { checked: true, size: "large" },
  { checked: true, size: "small" },
];

// The rows of the design
const rows = [
  { name: "Default", props: {} },
  { name: "Hover", props: { state: "hover" } },
  { name: "Focus", props: { state: "focus" } },
  { name: "Disabled", props: { disabled: true } },
  { name: "Error", props: { error: true }, uncheckedOnly: true },
];

// the interaction example
const plans = [
  { value: "lable 1", label: "Label 1", helpText: "HelpText 1" },
  { value: "lable 2", label: "Label 2", helpText: "HelpText 2" },
  { value: "lable 3", label: "Label 3", helpText: "HelpText 3" },
];

function RadioDocumentation() {
  const [plan, setPlan] = useState("lable 1");

  return (
    <div className="flex flex-col gap-16">
      <span className="font-semibold">Radio button</span>

      <div className="grid grid-cols-[100px_repeat(4,auto)] items-center justify-start gap-x-96 gap-y-24">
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
                <Radio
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

        {/* Interaction:*/}
        <span className="self-start text-neutral-grey">Interaction</span>
        <div className="col-span-4 flex flex-col items-start gap-16">
          <div role="radiogroup" aria-label="Plan" className="flex flex-col gap-16">
            {plans.map((item) => (
              <Radio
                key={item.value}
                name="plan"
                value={item.value}
                label={item.label}
                helpText={item.helpText}
                checked={plan === item.value}
                onChange={() => setPlan(item.value)}
              />
            ))}
          </div>

          <span className="text-neutral-grey">Selected: {plan}</span>
        </div>
      </div>
    </div>
  );
}

export default RadioDocumentation;