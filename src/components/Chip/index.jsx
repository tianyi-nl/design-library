import { Fragment, useState } from "react";
import { ChipSelect } from "./ChipSelect/component";
import { ChipDismiss } from "./ChipDismiss/component";
import { ChipSearch } from "./ChipSearch/component";

/* ---------- Section 1: chip select ---------- */

// A sample icon. The icon is content, so the page supplies it, not the chip.
function FrameIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 7V5a2 2 0 0 1 2-2h2M13 3h2a2 2 0 0 1 2 2v2M17 13v2a2 2 0 0 1-2 2h-2M7 17H5a2 2 0 0 1-2-2v-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const options = ["Item value 1", "Item value 2", "Item value 3", "Item value 4"];

const selectColumns = [
  { name: "Icon", props: { icon: <FrameIcon /> } },
  { name: "Icon + value", props: { icon: <FrameIcon />, value: "Value" } },
  { name: "Label", props: {} },
  { name: "Label + value", props: { value: "Value" } },
];

const selectRows = [
  { name: "Default", props: {} },
  { name: "Hover", props: { state: "hover" } },
  { name: "Focus", props: { state: "focus" } },
  { name: "Open", props: { state: "open" }, tall: true },
];

/* ---------- Section 2: chip dismiss ---------- */

const dismissColumns = [
  { name: "Not selected", props: {} },
  { name: "Selected", props: { selected: true } },
];

// Used by both the dismiss and the search tables
const pressRows = [
  { name: "Default", props: {} },
  { name: "Hover", props: { state: "hover" } },
  { name: "Pressed", props: { state: "pressed" } },
  { name: "Focus", props: { state: "focus" } },
];

const topics = ["Design", "Code", "Research", "Writing"];

/* ---------- Section 3: chip search ---------- */

const suggestions = ["Design systems", "Tailwind", "React"];

function ChipDocumentation() {
  const [fruit, setFruit] = useState();
  const [size, setSize] = useState();
  const [picked, setPicked] = useState(["Code"]);
  const [search, setSearch] = useState("");

  function toggleTopic(topic) {
    setPicked((current) =>
      current.includes(topic)
        ? current.filter((item) => item !== topic)
        : [...current, topic]
    );
  }

  return (
    <div className="flex flex-col gap-96">
      {/* Section 1: chip select */}
      <div className="flex flex-col gap-16">
        <span className="font-semibold">Chip select</span>

        <div className="grid grid-cols-[100px_repeat(4,220px)] items-start justify-start justify-items-center gap-x-48 gap-y-24">
          <span />
          {selectColumns.map((column) => (
            <span key={column.name} className="text-neutral-grey">
              {column.name}
            </span>
          ))}

          {selectRows.map((row) => (
            <Fragment key={row.name}>
              <span className="flex h-[40px] items-center justify-self-start text-neutral-grey">
                {row.name}
              </span>

              {selectColumns.map((column) => (
                <div key={column.name} className={row.tall ? "h-[240px]" : ""}>
                  <ChipSelect
                    label="Label"
                    options={options}
                    {...column.props}
                    {...row.props}
                  />
                </div>
              ))}
            </Fragment>
          ))}

          {/* Interaction row: a label plus two working examples */}
          <span className="flex h-[40px] items-center justify-self-start text-neutral-grey">
            Interaction
          </span>

          <div className="flex flex-col items-center gap-8">
            <ChipSelect
              label="Fruit"
              icon={<FrameIcon />}
              options={["Apple", "Banana", "Cherry", "Mango"]}
              value={fruit}
              onChange={setFruit}
            />
            <span className="text-neutral-grey">Selected: {fruit ?? "none"}</span>
          </div>

          <div className="flex flex-col items-center gap-8">
            <ChipSelect
              label="Size"
              options={["Small", "Medium", "Large"]}
              value={size}
              onChange={setSize}
            />
            <span className="text-neutral-grey">Selected: {size ?? "none"}</span>
          </div>
        </div>
      </div>

      {/* Sections 2 and 3, side by side */}
      <div className="flex flex-wrap items-start gap-[240px]">
        {/* Section 2: chip dismiss */}
        <div className="flex flex-col gap-16">
          <span className="font-semibold">Chip dismiss</span>

          <div className="grid grid-cols-[100px_repeat(2,auto)] items-center justify-start justify-items-start gap-x-48 gap-y-24">
            <span />
            {dismissColumns.map((column) => (
              <span key={column.name} className="text-neutral-grey">
                {column.name}
              </span>
            ))}

            {pressRows.map((row) => (
              <Fragment key={row.name}>
                <span className="text-neutral-grey">{row.name}</span>

                {dismissColumns.map((column) => (
                  <ChipDismiss
                    key={column.name}
                    label="Value"
                    {...column.props}
                    {...row.props}
                  />
                ))}
              </Fragment>
            ))}
          </div>

          {/* Interaction */}
          <span className="text-neutral-grey">Interaction</span>
          <div className="flex flex-wrap gap-8">
            {topics.map((topic) => (
              <ChipDismiss
                key={topic}
                label={topic}
                selected={picked.includes(topic)}
                onToggle={() => toggleTopic(topic)}
              />
            ))}
          </div>
          <span className="text-neutral-grey">
            Selected: {picked.length > 0 ? picked.join(", ") : "none"}
          </span>
        </div>

        {/* Section 3: chip search */}
        <div className="flex flex-col gap-16">
          <span className="font-semibold">Chip search</span>

          <div className="grid grid-cols-[100px_auto] items-center justify-start justify-items-start gap-x-48 gap-y-24">
            <span />
            <span className="text-neutral-grey">Default</span>

            {pressRows.map((row) => (
              <Fragment key={row.name}>
                <span className="text-neutral-grey">{row.name}</span>
                <ChipSearch label="Value" {...row.props} />
              </Fragment>
            ))}
          </div>

          {/* Interaction */}
          <span className="text-neutral-grey">Interaction</span>
          <div className="flex flex-wrap gap-8">
            {suggestions.map((item) => (
              <ChipSearch key={item} label={item} onClick={() => setSearch(item)} />
            ))}
          </div>
          <span className="text-neutral-grey">
            Searching for: {search || "nothing yet"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ChipDocumentation;