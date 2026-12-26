import React from 'react';
import FeedbackBanner from './component';

import Banner from "./component";

const variants = ["info", "success", "warning", "error", "neutral"];

// The four columns of the design: a heading and the props to pass
const columns = [
  {
    name: "Title + Description",
    props: { title: "Title", description: "Supporting text" },
  },
  {
    name: "Title only",
    props: { title: "Title" },
  },
  {
    name: "Description only",
    props: { description: "Supporting text" },
  },
  {
    name: "With Action",
    props: { title: "Title", description: "Supporting text", action: "Action" },
  },
];

function FeedbackBannerDocumentation() {
  return (
    <div className="flex flex-wrap items-start gap-48">
      {columns.map((column) => (
        <div key={column.name} className="flex w-[280px] flex-col gap-24">
          <span className="font-semibold">{column.name}</span>

          {variants.map((variant) => (
            <Banner key={variant} variant={variant} {...column.props} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default FeedbackBannerDocumentation;