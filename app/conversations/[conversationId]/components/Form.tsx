"use client";
import axios from "axios";
import { CldUploadButton } from "next-cloudinary";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { HiArrowUp, HiOutlinePhoto } from "react-icons/hi2";
import { useCurrentUser } from "@/app/context/CurrentUserContext";
import useConversation from "@/app/hooks/useConversation";
import usePendingMessages from "@/app/hooks/usePendingMessages";
import { getErrorMessage } from "@/app/libs/getErrorMessage";
import { MESSAGE_MAX_LENGTH } from "@/app/libs/limits";

const Form = () => {
  const { conversationId } = useConversation();
  const currentUser = useCurrentUser();
  const { add, confirm, remove } = usePendingMessages();
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Grow with the text, up to the max height set in the class name
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
  }, [text]);

  const send = async (content: { message?: string; image?: string }) => {
    const clientId = `${Date.now()}-${Math.random()}`;

    add({
      id: clientId,
      clientId,
      body: content.message ?? null,
      image: content.image ?? null,
      createdAt: new Date(),
      conversationId,
      senderId: currentUser.id,
      seenIds: [currentUser.id],
      seen: [],
      sender: currentUser,
    });

    try {
      const res = await axios.post("/api/messages", {
        ...content,
        conversationId,
        clientId,
      });
      confirm(clientId, res.data);
    } catch (error) {
      remove(clientId);
      toast.error(
        getErrorMessage(error, "Message not sent. Please try again."),
      );
      // Give the text back, unless they've started typing something else
      if (content.message) setText((current) => current || content.message!);
    }
  };

  const submit = () => {
    const message = text.trim();
    if (!message) return;
    setText("");
    send({ message });
    inputRef.current?.focus();
  };

  return (
    <div className="bg-surface px-3 pb-4 lg:px-6">
      <div className="mx-auto flex max-w-3xl items-end gap-1 rounded-3xl border border-line bg-canvas p-1.5 transition focus-within:border-muted">
        <CldUploadButton
          options={{ maxFiles: 1 }}
          onSuccess={(result: any) => {
            if (result?.info?.secure_url) {
              send({ image: result.info.secure_url });
            }
          }}
          uploadPreset="knbupfj7"
          className="icon-button !rounded-full"
        >
          <HiOutlinePhoto className="h-6 w-6" aria-hidden="true" />
          <span className="sr-only">Send a photo</span>
        </CldUploadButton>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="flex min-w-0 flex-1 items-end gap-1"
        >
          <textarea
            ref={inputRef}
            id="message"
            rows={1}
            value={text}
            maxLength={MESSAGE_MAX_LENGTH}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={(event) => {
              // Enter also confirms a word in some keyboards (isComposing)
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                submit();
              }
            }}
            aria-label="Message"
            placeholder="Write a message"
            className="max-h-40 flex-1 resize-none bg-transparent px-1 py-2 text-base leading-6 placeholder:text-muted focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 lg:text-[15px]"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            aria-label="Send"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition active:scale-95 disabled:bg-raised disabled:text-muted"
          >
            <HiArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
