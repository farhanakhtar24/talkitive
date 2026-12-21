import { Metadata } from "next";
import getCurrentUser from "../actions/getCurrentUser";
import getUsers from "../actions/getUsers";
import SideBar from "../components/SideBar/SideBar";
import UserList from "./components/UserList";

export const metadata: Metadata = {
  title: "People | Talkitive",
  description: "People on Talkitive",
};

export default async function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // SideBar also needs the current user, so load it alongside the list
  const [users] = await Promise.all([getUsers(), getCurrentUser()]);

  return (
    <SideBar>
      <UserList items={users} />
      <div className="h-full">{children}</div>
    </SideBar>
  );
}
