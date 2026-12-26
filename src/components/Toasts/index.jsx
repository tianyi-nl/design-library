import Toasts from "./component";

import React from "react";

const message =
  "A maximum of one to two lines is preferable on mobile and tablet.";

// The icon used in the design. The Toast accepts any icon as a prop
const WifiOffIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 20h.01" />
    <path d="M8.5 16.429a5 5 0 0 1 7 0" />
    <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
    <path d="M19 12.859a10 10 0 0 0-2.007-1.523" />
    <path d="M2 8.82a15 15 0 0 1 4.177-2.643" />
    <path d="M22 8.82a15 15 0 0 0-11.288-3.764" />
    <path d="m2 2 20 20" />
  </svg>
);

// The six rows of the design
const rows = [
  { size: "large", props: {} },
  { size: "large", props: { action: "View" } },
  { size: "large", props: { dismissible: true } },
  { size: "small", props: {} },
  { size: "small", props: { action: "View" } },
  { size: "small", props: { dismissible: true } },
];

function ToastsDocumentation() {
  return (
    <div className="grid grid-cols-[repeat(2,420px)] items-start gap-x-64 gap-y-24">
      {/* Header row */}
      <span className="font-semibold">No icon</span>
      <span className="font-semibold">With icon</span>

      {/* Each row gives two toasts: without and with the icon */}
      {rows.flatMap((row, index) =>
        [false, true].map((withIcon) => (
          <Toasts
            key={`${index}-${withIcon}`}
            message={message}
            size={row.size}
            icon={withIcon ? <WifiOffIcon /> : undefined}
            {...row.props}
          />
        )),
      )}
    </div>
  );
}

export default ToastsDocumentation;
