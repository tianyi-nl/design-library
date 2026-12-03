// The index file simply makes the component easier to import.

import React from "react";
import Button from "./component";

function ButtonDocumentation() {
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex flex-col items-start gap-2">
        <span>Primary Button</span>
        <Button title="Primary" onClick={() => alert("Primary Button Clicked")} />
      </div>

      <div className="flex flex-col items-start gap-2">
        <span>Secondary Button</span>
        <Button
          title="Secondary"
          variant="secondary"
          onClick={() => alert("Secondary Button Clicked")}
        />
      </div>
    </div>
  );
}

export default ButtonDocumentation;
