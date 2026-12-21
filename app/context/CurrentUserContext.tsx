"use client";
import React, { createContext, useContext } from "react";
import { SafeUser } from "@/app/libs/safeUser";

const Context = createContext<SafeUser | null>(null);

// The signed-in user from the server. Unlike useSession, it is there on the
// first render, so chats never flash the wrong name while the session loads.
export const CurrentUserProvider = ({
  user,
  children,
}: {
  user: SafeUser;
  children: React.ReactNode;
}) => <Context.Provider value={user}>{children}</Context.Provider>;

export const useCurrentUser = () => {
  const user = useContext(Context);

  if (!user) {
    throw new Error("useCurrentUser needs a CurrentUserProvider above it");
  }

  return user;
};
