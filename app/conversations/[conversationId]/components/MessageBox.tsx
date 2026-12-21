"use client";
import clsx from "clsx";
import Image from "next/image";
import React, { useState } from "react";
import Avatar from "@/app/components/Avatar";
import LocalTime from "@/app/components/LocalTime";
import { useCurrentUser } from "@/app/context/CurrentUserContext";
import { FullMessageType } from "@/app/types";
import ImageModal from "./ImageModal";

type Props = {
  data: FullMessageType;
  isGroup: boolean;
  // Position within a run of messages from the same person
  isFirst: boolean;
  isLast: boolean;
  isNewest: boolean;
  animate: boolean;
};

const MessageBox = ({
  data,
  isGroup,
  isFirst,
  isLast,
  isNewest,
  animate,
}: Props) => {
  const currentUser = useCurrentUser();
  const [imageOpen, setImageOpen] = useState(false);

  const isOwn = data.senderId === currentUser.id;
  const isSending = !!data.clientId && data.id === data.clientId;
  const seenBy = data.seen.filter(({ id }) => id !== data.senderId);

  const receipt = isSending
    ? "Sending"
    : !seenBy.length
      ? "Sent"
      : isGroup
        ? `Seen by ${seenBy.map(({ name }) => name).join(", ")}`
        : "Seen";

  return (
    <div
      className={clsx(
        "flex items-end gap-2",
        animate && "animate-rise",
        isOwn && "justify-end",
        isFirst ? "mt-4" : "mt-1",
      )}
    >
      {!isOwn && (
        <div className="w-8 shrink-0">
          {isLast && <Avatar user={data.sender} size="sm" showStatus={false} />}
        </div>
      )}
      <div
        className={clsx(
          "flex max-w-[80%] flex-col sm:max-w-[65%]",
          isOwn ? "items-end" : "items-start",
        )}
      >
        {isFirst && !isOwn && isGroup && (
          <p className="mb-1 px-3 text-xs font-medium text-muted">
            {data.sender?.name ?? "Deleted user"}
          </p>
        )}
        {data.image ? (
          <>
            <button
              type="button"
              onClick={() => setImageOpen(true)}
              className="overflow-hidden rounded-2xl"
              aria-label="View photo"
            >
              <Image
                alt=""
                height={288}
                width={288}
                src={data.image}
                className="h-auto max-h-80 w-72 max-w-full object-cover"
              />
            </button>
            <ImageModal
              src={data.image}
              isOpen={imageOpen}
              onClose={() => setImageOpen(false)}
            />
          </>
        ) : (
          <p
            className={clsx(
              "max-w-full whitespace-pre-wrap break-words rounded-[20px] px-4 py-2.5 text-[15px] leading-snug transition-opacity",
              isOwn ? "bg-bubble text-bubble-ink" : "bg-raised text-ink",
              isLast && (isOwn ? "rounded-br-md" : "rounded-bl-md"),
              isSending && "opacity-60",
            )}
          >
            {data.body}
          </p>
        )}
        {isLast && (
          <p className="mt-1 px-1 text-xs text-muted">
            <LocalTime date={data.createdAt} />
            {isOwn && isNewest && ` · ${receipt}`}
          </p>
        )}
      </div>
    </div>
  );
};

export default MessageBox;
