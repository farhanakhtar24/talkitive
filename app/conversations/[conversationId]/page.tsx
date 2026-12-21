import getConversationById from "@/app/actions/getConversationById";
import getMessages from "@/app/actions/getMessages";
import EmptyState from "@/app/components/EmptyState";
import React from "react";
import Header from "./components/Header";
import Body from "./components/Body";
import Form from "./components/Form";

interface IParams {
  conversationId: string;
}

const page = async ({ params }: { params: Promise<IParams> }) => {
  const { conversationId } = await params;
  const [conversation, messages] = await Promise.all([
    getConversationById(conversationId),
    getMessages(conversationId),
  ]);

  return (
    <div className="flex h-full flex-col lg:pl-80">
      {conversation ? (
        <>
          <Header conversation={conversation} />
          <Body initialMessages={messages} isGroup={!!conversation.isGroup} />
          <Form />
        </>
      ) : (
        <EmptyState
          title="Conversation not found"
          text="It may have been deleted, or you're not part of it."
          action={{ label: "Back to chats", href: "/conversations" }}
        />
      )}
    </div>
  );
};

export default page;
