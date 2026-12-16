import Tabs, { Tab } from "./component";

function TabsDocumentation() {
  return (
    <div className="flex flex-col gap-160">
      {/* Section 1: state table */}
      <div className="grid grid-cols-[100px_auto_auto] items-center justify-start gap-x-48 gap-y-64">
        {/* Header row */}
        <span />
        <span className="font-semibold text-center">Active</span>
        <span className="font-semibold text-center">Inactive</span>

        {/* Default */}
        <span className="text-neutral-grey">Default</span>
        <Tab label="Label" active className="w-[320px]" />
        <Tab label="Label" className="w-[320px]" />

        {/* Hover */}
        <span className="text-neutral-grey">Hover</span>
        <Tab label="Label" active state="hover" className="w-[320px]" />
        <Tab label="Label" state="hover" className="w-[320px]" />

        {/* Focus */}
        <span className="text-neutral-grey">Focus</span>
        <Tab label="Label" active state="focus" className="w-[320px]" />
        <Tab label="Label" state="focus" className="w-[320px]" />
      </div>

      {/* Section 2: interactive example */}
      <div className="flex flex-col gap-64 max-w-[480px]">
        <span className="font-semibold">Interactive</span>
        <Tabs
          tabs={[
            { label: "Label 1", content: "content 1" },
            { label: "Label 2", content: "content 2" },
            { label: "Label 3", content: "content 3" },
          ]}
        />
      </div>
    </div>
  );
}

export default TabsDocumentation;