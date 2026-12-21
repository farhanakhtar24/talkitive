import React from "react";
import { Spinner } from "./Button";

// Fills only its own area, so the sidebar and lists stay clickable
const PageLoader = () => (
  <div
    className="flex h-full min-h-[50vh] items-center justify-center text-muted"
    role="status"
  >
    <Spinner />
    <span className="sr-only">Loading</span>
  </div>
);

export default PageLoader;
