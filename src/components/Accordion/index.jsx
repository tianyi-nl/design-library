import Accordion, { AccordionItem } from "./component";

const sampleContent = (
  <>
    <p>
      This is a description that can contain basic text styling such as{" "}
      <strong>bold</strong>, <span className="font-medium">medium</span>,{" "}
      <em>italic</em> and <s>strikethrough</s>.
    </p>

    <ul>
      <li>It also allows you to display lists</li>
      <li>Such as this unordered list</li>
    </ul>

    <ol>
      <li>Or to use a numbered list instead</li>
      <li>If that's more to your liking</li>
    </ol>

    <p>You could finish with a call to action</p>
  </>
);

const items = Array.from({ length: 8 }, (_, i) => ({
  title: `Title ${i + 1}`,
  content: sampleContent,
}));

function AccordionDocumentation() {
  return (
    <div className="flex flex-col gap-40">
      {/* Section 1: the design, no interaction */}
      <div className="flex flex-col gap-16">
        <span className="font-semibold">Design</span>

        <div className="grid grid-cols-[100px_320px_320px_320px] items-start gap-x-24 gap-y-24">
          {/* Header row */}
          <span />
          <span className="font-semibold">Default</span>
          <span className="font-semibold">Hover</span>
          <span className="font-semibold">Focus</span>

          {/* Closed */}
          <span className="text-neutral-grey">Closed</span>
          <AccordionItem title="Title" />
          <AccordionItem title="Title" state="hover" />
          <AccordionItem title="Title" state="focus" />

          {/* Open */}
          <span className="text-neutral-grey">Open</span>
          <AccordionItem title="Title" open>
            {sampleContent}
          </AccordionItem>
          <AccordionItem title="Title" open state="hover">
            {sampleContent}
          </AccordionItem>
          <AccordionItem title="Title" open state="focus">
            {sampleContent}
          </AccordionItem>

          {/* Interaction: one more row in the same grid */}
          <span className="text-neutral-grey">Interaction</span>
          <div className="col-span-3 max-w-[480px]">
            <Accordion items={items} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccordionDocumentation;
