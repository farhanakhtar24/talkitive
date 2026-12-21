"use client";
import { signOut } from "next-auth/react";
import React from "react";
import Button from "../Button";
import Logo from "../Logo";

// Shown when someone is signed in but their account no longer exists
const SessionExpired = () => (
  <main className="flex h-full flex-col items-center justify-center px-6 text-center">
    <Logo className="h-12 w-12" />
    <h1 className="mt-5 font-display text-xl font-semibold">
      We couldn&apos;t find your account
    </h1>
    <p className="mb-5 mt-1.5 max-w-xs text-[15px] text-muted">
      It may have been removed. Sign in again to continue.
    </p>
    <Button onClick={() => signOut({ callbackUrl: "/" })}>Sign in again</Button>
  </main>
);

export default SessionExpired;
