import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import classNames from "classnames";

function Home() {
  const [selectedComponent, setSelectedComponent] = React.useState("Button");
  const navigate = useNavigate();
  const components = [
    {
      name: "Button",
      path: "button",
    },
    {
      name: "Input",
      path: "input",
    },
    {
      name: "Tab",
      path: "tab",
    },
    {
      name: "Accordion",
      path: "accordion",
    },
    {
      name: "Loader",
      path: "loader",
    },
    {
      name: "Checkbox",
      path: "checkbox",
    },
    {
      name: "Badge",
      path: "badge",
    },
    {
      name: "Modal",
      path: "modal",
    },
    {
      name: "FeedbackBanner",
      path: "feedbackbanner",
    },
     {
      name: "Toasts",
      path: "toasts",
    },
     {
      name: "Tooltip",
      path: "tooltip",
    },
     {
      name: "Radio",
      path: "radio",
    },
     {
      name: "Chip",
      path: "chip",
    } 
  ];

  return (
    <div className="flex gap-24">
      <div className="h-full bg-brand-blue">
        <h1 className="mt-24 mb-40 px-24 text-heading-l text-white">
          <span className="px-24 pt-24 pb-40 text-heading-l text-white">Components</span>
        </h1>

        <div className="flex flex-col gap-24 px-24 my-10">
          {components.map((component) => {
            return (
              <div
                key={component.name}
                onClick={() => {
                  setSelectedComponent(component.name);
                  navigate(`/${component.path}`);
                }}
                className={classNames("cursor-pointer px-24 py-8", {
                  "border border-white rounded":
                    window.location.pathname === `/${component.path}`,
                })}
              >
                <span className="text-white">{component.name}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="px-16 my-16 w-full flex flex-col gap-24">
        <h1 className="text-2xl text-primary ">{selectedComponent}</h1>
        <hr />
        <Outlet />
      </div>
    </div>
  );
}

export default Home;
