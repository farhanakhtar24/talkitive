"use client";

import clsx from "clsx";
import Link from "next/link";
import React from "react";
import Avatar from "@/app/components/Avatar";
import AvatarGroup from "@/app/components/AvatarGroup";
import LocalTime from "@/app/components/LocalTime";
import { useCurrentUser } from "@/app/context/CurrentUserContext";
import useOtherUser from "@/app/hooks/useOtherUser";
import { FullConversationType } from "@/app/types";

type Props = {
  data: FullConversationType;
  selected?: boolean;
};

const ConversationBox = ({ data, selected }: Props) => {
  const currentUser = useCurrentUser();
  const otherUser = useOtherUser(data);

  const lastMessage = data.messages?.[data.messages.length - 1];
  const isOwn = lastMessage?.senderId === currentUser.id;
  const isUnread =
    !!lastMessage && !isOwn && !lastMessage.seenIds.includes(currentUser.id);

  const preview = !lastMessage
    ? "Say hello"
    : `${isOwn ? "You: " : ""}${
        lastMessage.image ? "Sent a photo" : lastMessage.body
      }`;

  return (
    <Link
      href={`/conversations/${data.id}`}
      aria-current={selected ? "page" : undefined}
      className={clsx(
        "flex items-center gap-3 rounded-2xl p-3 transition",
        selected ? "bg-raised" : "hover:bg-raised/60",
      )}
    >
      {data.isGroup ? (
        <AvatarGroup users={data.users} />
      ) : (
        <Avatar user={otherUser} />
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[15px] font-semibold">
            {data.name || otherUser?.name || "Deleted user"}
          </span>
          {lastMessage && (
            <span className="shrink-0 text-xs text-muted">
              <LocalTime date={lastMessage.createdAt} relative />
            </span>
          )}
        </span>
        <span className="mt-0.5 flex items-center justify-between gap-2">
          <span
            className={clsx(
              "truncate text-sm",
              isUnread ? "font-semibold text-ink" : "text-muted",
            )}
          >
            {preview}
          </span>
          {isUnread && (
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent">
              <span className="sr-only">Unread</span>
            </span>
          )}
        </span>
      </span>
    </Link>
  );
};

export default ConversationBox;
