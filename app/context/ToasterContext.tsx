"use client";

import React from "react";
import { Toaster } from "react-hot-toast";

const ToasterContext = () => (
  <Toaster
    toastOptions={{
      className:
        "!rounded-xl !border !border-line !bg-surface !text-sm !text-ink !shadow-lg",
    }}
  />
);

export default ToasterContext;
