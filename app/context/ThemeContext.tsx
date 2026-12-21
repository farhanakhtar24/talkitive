"use client";
import { ThemeProvider } from "next-themes";
import React from "react";

const ThemeContext = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider attribute="class" disableTransitionOnChange>
    {children}
  </ThemeProvider>
);

export default ThemeContext;
