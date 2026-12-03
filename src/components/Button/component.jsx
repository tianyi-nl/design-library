import React from "react";

const baseStyles =
  "px-4 py-2 rounded-md font-medium border-2 border-brand-yellow cursor-pointer transition-colors";

const variants = {
  primary:
    "bg-brand-yellow text-brand-blue hover:bg-brand-yellow10 hover:border-brand-yellow10",
  secondary:
    "bg-transparent text-brand-blue hover:bg-brand-yellow90",
};

// actual reusable Button component

function Button({ title, onclick,variant = "primary" }) {
  return <button onClick={onclick}>{title}</button>;
}

export default Button;
