import Checkbox from "./component";

function CheckboxDocumentation() {
  return (
    <div className="flex flex-col gap-24">
      <Checkbox label="Label" helpText="Help text" />
      <Checkbox label="Label" helpText="Help text" defaultChecked />
      <Checkbox label="Label" helpText="Help text" disabled />
      <Checkbox label="Label" helpText="Help text" error />
    </div>
  );
}

export default CheckboxDocumentation;