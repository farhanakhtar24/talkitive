"use client";
import axios from "axios";
import { isSameDay } from "date-fns";
import React, { Fragment, useEffect, useRef, useState } from "react";
import { formatDay } from "@/app/components/LocalTime";
import useConversation from "@/app/hooks/useConversation";
import useMounted from "@/app/hooks/useMounted";
import usePendingMessages from "@/app/hooks/usePendingMessages";
import { conversationChannel } from "@/app/libs/channels";
import { pusherClient } from "@/app/libs/pusher";
import { FullMessageType } from "@/app/types";
import MessageBox from "./MessageBox";

type Props = {
  initialMessages: FullMessageType[];
  isGroup: boolean;
};

const GROUP_GAP_MS = 5 * 60 * 1000;

// Messages from one person, sent close together, are shown as one run
const isSameRun = (a?: FullMessageType, b?: FullMessageType) =>
  !!a &&
  !!b &&
  a.senderId === b.senderId &&
  Math.abs(+new Date(a.createdAt) - +new Date(b.createdAt)) < GROUP_GAP_MS;

const Body = ({ initialMessages, isGroup }: Props) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const hasScrolled = useRef(false);
  const mounted = useMounted();
  const [messages, setMessages] = useState(initialMessages);

  const { conversationId } = useConversation();
  const { pending } = usePendingMessages();

  // Hide a pending message once the real one has arrived
  const unsynced = pending.filter(
    (item) =>
      item.conversationId === conversationId &&
      !messages.some(
        ({ id, clientId }) => id === item.id || clientId === item.clientId,
      ),
  );
  const allMessages = [...messages, ...unsynced];

  // Open at the newest message, then glide to new ones as they arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: hasScrolled.current ? "smooth" : "auto",
    });
    hasScrolled.current = true;
  }, [allMessages.length]);

  useEffect(() => {
    // A missed read receipt isn't worth interrupting anyone for
    const markSeen = () =>
      axios.post(`/api/conversations/${conversationId}/seen`).catch(() => {});

    markSeen();

    const channelName = conversationChannel(conversationId);
    const channel = pusherClient.subscribe(channelName);

    channel.bind("messages:new", (message: FullMessageType) => {
      markSeen();
      setMessages((current) =>
        current.some(({ id }) => id === message.id)
          ? current
          : [...current, message],
      );
    });
    channel.bind("message:update", (updated: FullMessageType) =>
      setMessages((current) =>
        current.map((message) =>
          message.id === updated.id
            ? { ...updated, clientId: message.clientId }
            : message,
        ),
      ),
    );

    return () => {
      channel.unbind();
      pusherClient.unsubscribe(channelName);
    };
  }, [conversationId]);

  return (
    <div className="flex-1 overflow-y-auto bg-surface px-4 lg:px-6">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-end pb-4">
        {!allMessages.length && (
          <p className="my-auto text-center text-[15px] text-muted">
            No messages yet. Say hello.
          </p>
        )}
        {allMessages.map((message, i) => {
          const previous = allMessages[i - 1];
          const date = new Date(message.createdAt);
          const isNewDay =
            !previous || !isSameDay(new Date(previous.createdAt), date);

          return (
            <Fragment key={message.clientId ?? message.id}>
              {mounted && isNewDay && (
                <p className="mb-1 mt-6 text-center text-xs font-medium text-muted">
                  {formatDay(date)}
                </p>
              )}
              <MessageBox
                data={message}
                isGroup={isGroup}
                isFirst={!isSameRun(previous, message)}
                isLast={!isSameRun(message, allMessages[i + 1])}
                isNewest={i === allMessages.length - 1}
                animate={i >= initialMessages.length}
              />
            </Fragment>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default Body;
