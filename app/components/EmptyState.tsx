import Link from "next/link";
import React from "react";
import Logo from "./Logo";

type Props = {
  title: string;
  text: string;
  action?: { label: string; href: string };
};

const EmptyState = ({ title, text, action }: Props) => (
  <div className="flex h-full items-center justify-center px-6">
    <div className="flex max-w-xs flex-col items-center text-center">
      <Logo className="h-12 w-12" />
      <h2 className="mt-5 font-display text-xl font-semibold">{title}</h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{text}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink transition hover:opacity-90"
        >
          {action.label}
        </Link>
      )}
    </div>
  </div>
);

export default EmptyState;
