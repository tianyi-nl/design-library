import { useState } from "react";
import { AccordionItem } from "./component";

function AccordionDocumentation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-[480px]">
      <AccordionItem title="Title" open={open} onToggle={() => setOpen(!open)}>
        <p>Some content</p>
      </AccordionItem>
    </div>
  );
}

export default AccordionDocumentation;