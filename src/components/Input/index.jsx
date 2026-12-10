import React from "react";
import Input from "./component";

function InputDocumentation() {
  return (
    <div className="flex flex-col gap-40 max-w-[320px]">
      {/* Enabled */}
      <Input label="Label" />

      {/* Hover */}
      <Input label="Label" state="hover" />

      {/* Filled */}
      <Input label="Label" defaultValue="Input value" />

      {/* Focused */}
      <Input label="Label" state="focus" defaultValue="Input value" />

      {/* Error */}

      <Input
        label="Lable"
        status="error"
        message="Feedback message"
        defaultValue="Input value"
      />

      {/* Validated */}
      <Input
        label="Label"
        status="success"
        message="Feedback message"
        defaultValue="Input value"
      />

      {/* Disabled */}
      <Input label="Label" disabled defaultValue="Input value" />
    </div>
  );
}

export default InputDocumentation;
