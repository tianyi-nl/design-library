import Tooltip from "./component";

// The icon the tooltip points at. It belongs to the scene, not to the component
const InfoIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-[24px] text-brand-blue"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);

const description =
  "The tooltip always has a description that can take one or two lines.";

// The two variations of the design
const variations = [
  {
    name: "Description only",
    props: { description },
  },
  {
    name: "Title and description",
    props: { title: "An optional title for the tooltip", description },
  },
];

function TooltipDocumentation() {
  return (
    <div className="flex flex-wrap items-start gap-96">
      {variations.map((variation) => (
        <div
          key={variation.name}
          className="flex w-[400px] flex-col items-center gap-8"
        >
          <span className="mb-16 self-start font-semibold">{variation.name}</span>

          <InfoIcon />

          <Tooltip {...variation.props} />
        </div>
      ))}
    </div>
  );
}

export default TooltipDocumentation;