import { Metadata } from "next";
import getConversations from "../actions/getConversations";
import getUsers from "../actions/getUsers";
import SideBar from "../components/SideBar/SideBar";
import ConversationsList from "./components/ConversationsList";

export const metadata: Metadata = {
  title: "Chats | Talkitive",
  description: "Your Talkitive conversations",
};

export default async function ConversationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [conversations, users] = await Promise.all([
    getConversations(),
    getUsers(),
  ]);

  return (
    <SideBar>
      <ConversationsList users={users} initialItems={conversations} />
      {children}
    </SideBar>
  );
}
