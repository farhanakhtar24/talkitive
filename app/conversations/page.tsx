import React from "react";
import EmptyState from "../components/EmptyState";

const page = () => {
  return (
    <div className="hidden h-full lg:block lg:pl-80">
      <EmptyState
        title="Your chats live here"
        text="Open one from the list, or find someone new to talk to."
        action={{ label: "Find people", href: "/users" }}
      />
    </div>
  );
};

export default page;
