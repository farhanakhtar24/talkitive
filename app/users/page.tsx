import React from "react";
import EmptyState from "../components/EmptyState";

const page = () => {
  return (
    <div className="hidden h-full lg:block lg:pl-80">
      <EmptyState
        title="Who do you want to talk to?"
        text="Pick someone from the list to open a chat with them."
      />
    </div>
  );
};

export default page;
