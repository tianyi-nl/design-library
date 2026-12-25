import { Fragment } from "react";
import Badge from "./component";


const variants = ["info", "success", "warning", "error", "neutral"];

function BadgeDocumentation() {
  return (
    <div className="grid grid-cols-[100px_auto_auto] items-center justify-start gap-x-96 gap-y-48">
      {/* Header row */}
      <span />
      <span className="font-semibold">Dot</span>
      <span className="font-semibold">Icon</span>

      {/* One row per variant */}
      {variants.map((variant) => (
        <Fragment key={variant}>
          <span className="capitalize text-neutral-grey">{variant}</span>
          <div>
            <Badge label="Label" variant={variant} indicator="dot" />
          </div>
          <div>
            <Badge label="Label" variant={variant} indicator="icon" />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export default BadgeDocumentation;