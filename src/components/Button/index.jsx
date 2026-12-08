// The index file simply makes the component easier to import.

import React from "react";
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

function ButtonDocumentation() {
  return (
    <div className="flex flex-col gap-96">
      <div className="grid grid-cols-[100px_auto_auto] items-center justify-start gap-x-80 gap-y-40">
        {/* Header row */}
        <span />
        <span className="font-semibold">Large (desktop)</span>
        <span className="font-semibold">Small (mobile)</span>

        {/* Default */}
        <span className="text-neutral-grey">Default</span>
        <div>
          <Button title="Label" size="large" icon={<FrameIcon />} />
        </div>
        <div>
          <Button title="Label" size="small" icon={<FrameIcon />} />
        </div>

        {/* Hover */}
        <span className="text-neutral-grey">Hover</span>
        <div>
          <Button
            title="Label"
            size="large"
            icon={<FrameIcon />}
            state="hover"
          />
        </div>
        <div>
          <Button
            title="Label"
            size="small"
            icon={<FrameIcon />}
            state="hover"
          />
        </div>

        {/* Pressed */}
        <span className="text-neutral-grey">Pressed</span>
        <div>
          <Button
            title="Label"
            size="large"
            icon={<FrameIcon />}
            state="pressed"
          />
        </div>
        <div>
          <Button
            title="Label"
            size="small"
            icon={<FrameIcon />}
            state="pressed"
          />
        </div>

        {/* Focus */}
        <span className="text-neutral-grey">Focus</span>
        <div>
          <Button
            title="Label"
            size="large"
            icon={<FrameIcon />}
            state="focus"
          />
        </div>
        <div>
          <Button
            title="Label"
            size="small"
            icon={<FrameIcon />}
            state="focus"
          />
        </div>

        {/* Disabled */}
        <span className="text-neutral-grey">Disabled</span>
        <div>
          <Button title="Label" size="large" icon={<FrameIcon />} disabled />
        </div>
        <div>
          <Button title="Label" size="small" icon={<FrameIcon />} disabled />
        </div>
      </div>

      {/* Responsive example */}
      <div className="grid grid-cols-[100px_auto_auto] items-center justify-start gap-x-80 gap-y-40">
        <span />
        <div className="flex flex-col items-start gap-40">
          <span className="font-semibold">Responsive (default)</span>
          <Button
            title="Label"
            icon={<FrameIcon />}
            onClick={() => alert("Button clicked")}
          />
        </div>
      </div>
    </div>
  );
}

export default ButtonDocumentation;
