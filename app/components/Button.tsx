"use client";

import clsx from "clsx";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
  fullWidth?: boolean;
  loading?: boolean;
};

export const Spinner = () => (
  <span
    className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
    aria-hidden="true"
  />
);

// type defaults to "button" so a button only submits a form when asked to
const Button = ({
  variant = "primary",
  type = "button",
  fullWidth,
  loading,
  disabled,
  className,
  children,
  ...props
}: Props) => (
  <button
    type={type}
    disabled={disabled || loading}
    className={clsx(
      "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
      fullWidth && "w-full",
      variant === "primary" && "bg-accent text-accent-ink hover:opacity-90",
      variant === "secondary" &&
        "border border-line bg-surface text-ink hover:bg-raised",
      variant === "danger" && "bg-danger text-danger-ink hover:opacity-90",
      className,
    )}
    {...props}
  >
    {loading && <Spinner />}
    {children}
  </button>
);

export default Button;
