"use client";
import { useTheme } from "next-themes";
import React from "react";
import { HiMoon, HiSun } from "react-icons/hi2";
import useMounted from "@/app/hooks/useMounted";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = useMounted() && resolvedTheme === "dark";
  const label = isDark ? "Use light theme" : "Use dark theme";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="icon-button"
      aria-label={label}
      title={label}
    >
      {isDark ? <HiSun className="h-5 w-5" /> : <HiMoon className="h-5 w-5" />}
    </button>
  );
};

export default ThemeToggle;
