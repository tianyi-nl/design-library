import { useState } from "react";
import Button from "../Button/component";
import Modal, { ModalCard } from "./component";

// The texts are shared, so they are written once
const content = {
  title: "Title of one or two lines",
  description:
    "This is the description of the modal that should take no more than 3 lines.",
  secondaryLabel: "Secondary action",
  primaryLabel: "Primary action",
};

function ModalDocumentation() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-64">
      {/* Section 1: the design when the modal is open */}
      <div className="flex flex-col gap-16">
        <span className="font-semibold">Design</span>

        <div className="flex flex-wrap items-start gap-96">
          <div className="flex flex-col gap-16">
            <span className="text-neutral-grey">Desktop</span>
            <div className="flex min-h-[300px] w-[600px] items-center justify-center bg-opacity-black-alpha70 p-24">
              <ModalCard {...content} layout="desktop" />
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <span className="text-neutral-grey">Mobile</span>
            <div className="flex min-h-[300px] w-[375px] items-center justify-center bg-opacity-black-alpha70 p-16">
              <ModalCard {...content} layout="mobile" />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: the interaction */}
      <div className="flex flex-col items-start gap-16">
        <span className="font-semibold">Interaction</span>

        <Button title="Open modal" onClick={() => setOpen(true)} />

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          {...content}
          onSecondary={() => setOpen(false)}
          onPrimary={() => setOpen(false)}
        />
      </div>
    </div>
  );
}

export default ModalDocumentation;