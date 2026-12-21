"use client";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { HiOutlineUserGroup } from "react-icons/hi2";
import SearchInput from "@/app/components/Inputs/SearchInput";
import { useCurrentUser } from "@/app/context/CurrentUserContext";
import useConversation from "@/app/hooks/useConversation";
import { userChannel } from "@/app/libs/channels";
import { pusherClient } from "@/app/libs/pusher";
import { SafeUser } from "@/app/libs/safeUser";
import { FullConversationType } from "@/app/types";
import ConversationBox from "./ConversationBox";
import GroupChatModal from "./GroupChatModal";

type Props = {
  initialItems: FullConversationType[];
  users: SafeUser[];
};

const lastActivity = ({ messages, lastMessageAt }: FullConversationType) =>
  new Date(
    messages?.[messages.length - 1]?.createdAt ?? lastMessageAt,
  ).getTime();

const ConversationsList = ({ users, initialItems }: Props) => {
  const currentUser = useCurrentUser();
  const router = useRouter();
  const { isOpen, conversationId } = useConversation();
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Pick up fresh data after router.refresh()
  useEffect(() => setItems(initialItems), [initialItems]);

  useEffect(() => {
    const channelName = userChannel(currentUser.id);
    const channel = pusherClient.subscribe(channelName);

    channel.bind("conversation:new", (conversation: FullConversationType) =>
      setItems((current) =>
        current.some(({ id }) => id === conversation.id)
          ? current
          : [conversation, ...current],
      ),
    );
    channel.bind("conversation:update", (update: FullConversationType) =>
      setItems((current) =>
        current.map((item) =>
          item.id === update.id ? { ...item, messages: update.messages } : item,
        ),
      ),
    );

    return () => {
      channel.unbind();
      pusherClient.unsubscribe(channelName);
    };
  }, [currentUser.id]);

  // Separate from the subscription above, which must survive switching chats
  useEffect(() => {
    const removeHandler = ({ id }: { id: string }) => {
      setItems((current) => current.filter((item) => item.id !== id));
      if (conversationId === id) router.push("/conversations");
    };

    pusherClient.bind("conversation:remove", removeHandler);
    return () => {
      pusherClient.unbind("conversation:remove", removeHandler);
    };
  }, [conversationId, router]);

  const search = query.trim().toLowerCase();
  const visible = items
    .filter(({ name, users }) =>
      [
        name,
        ...users.filter(({ id }) => id !== currentUser.id).map((u) => u.name),
      ]
        .join(" ")
        .toLowerCase()
        .includes(search),
    )
    .sort((a, b) => lastActivity(b) - lastActivity(a));

  return (
    <>
      <GroupChatModal
        users={users}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
      <aside className={clsx("list-panel", isOpen && "hidden lg:flex")}>
        <div className="space-y-4 px-4 pb-3 pt-6">
          <div className="flex items-center justify-between px-1">
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              Chats
            </h1>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="icon-button -my-1.5 -mr-2"
              aria-label="New group"
              title="New group"
            >
              <HiOutlineUserGroup className="h-[22px] w-[22px]" />
            </button>
          </div>
          <SearchInput label="Search chats" value={query} onChange={setQuery} />
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {visible.map((item) => (
            <ConversationBox
              key={item.id}
              data={item}
              selected={conversationId === item.id}
            />
          ))}
          {!visible.length && (
            <p className="px-4 py-8 text-center text-sm text-muted">
              {search
                ? `No chats match "${query.trim()}"`
                : "No chats yet. Go to People to start one."}
            </p>
          )}
        </div>
      </aside>
    </>
  );
};

export default ConversationsList;
