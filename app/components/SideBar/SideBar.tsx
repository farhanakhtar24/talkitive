import React from "react";
import getCurrentUser from "@/app/actions/getCurrentUser";
import { CurrentUserProvider } from "@/app/context/CurrentUserContext";
import Navigation from "./Navigation";
import SessionExpired from "./SessionExpired";

type Props = {
  children: React.ReactNode;
};

const SideBar = async ({ children }: Props) => {
  const currentUser = await getCurrentUser();

  if (!currentUser) return <SessionExpired />;

  return (
    <CurrentUserProvider user={currentUser}>
      <Navigation />
      <main className="h-dvh lg:pl-20">{children}</main>
    </CurrentUserProvider>
  );
};

export default SideBar;
