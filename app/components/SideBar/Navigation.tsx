"use client";
import clsx from "clsx";
import Link from "next/link";
import React, { useState } from "react";
import { useCurrentUser } from "@/app/context/CurrentUserContext";
import useConversation from "@/app/hooks/useConversation";
import useRoutes from "@/app/hooks/useRoutes";
import Avatar from "../Avatar";
import Logo from "../Logo";
import SettingsModal from "./SettingsModal";
import ThemeToggle from "./ThemeToggle";

const Navigation = () => {
  const routes = useRoutes();
  const currentUser = useCurrentUser();
  const { isOpen: isChatOpen } = useConversation();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />

      <nav
        aria-label="Main"
        className="fixed inset-y-0 left-0 z-40 hidden w-20 flex-col items-center border-r border-line bg-surface py-5 lg:flex"
      >
        <Logo />
        <ul className="mt-8 flex flex-col gap-2">
          {routes.map(({ href, label, icon: Icon, active }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-medium transition",
                  active
                    ? "bg-raised text-ink"
                    : "text-muted hover:bg-raised hover:text-ink",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="rounded-full transition hover:opacity-80"
            aria-label="Your profile"
            title="Your profile"
          >
            <Avatar user={currentUser} />
          </button>
        </div>
      </nav>

      {!isChatOpen && (
        <nav
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-40 flex h-16 border-t border-line bg-surface lg:hidden"
        >
          {routes.map(({ href, label, icon: Icon, active }) => (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium",
                active ? "text-accent" : "text-muted",
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted"
          >
            <Avatar user={currentUser} size="xs" showStatus={false} />
            You
          </button>
        </nav>
      )}
    </>
  );
};

export default Navigation;
