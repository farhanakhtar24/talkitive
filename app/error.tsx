"use client";
import React, { useEffect } from "react";
import Button from "./components/Button";
import Logo from "./components/Logo";

type Props = { error: Error & { digest?: string }; reset: () => void };

const ErrorPage = ({ error, reset }: Props) => {
  useEffect(() => console.error(error), [error]);

  return (
    <main className="flex h-dvh flex-col items-center justify-center px-6 text-center">
      <Logo className="h-12 w-12" />
      <h1 className="mt-5 font-display text-xl font-semibold">
        This page didn&apos;t load
      </h1>
      <p className="mb-5 mt-1.5 max-w-xs text-[15px] text-muted">
        We couldn&apos;t reach the server. Check your connection and try again.
      </p>
      {/* reset() alone re-renders without asking the server again */}
      <Button
        onClick={() => {
          reset();
          window.location.reload();
        }}
      >
        Try again
      </Button>
    </main>
  );
};

export default ErrorPage;
