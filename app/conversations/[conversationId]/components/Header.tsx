"use client";
import { Conversation } from "@prisma/client";
import Link from "next/link";
import React, { useState } from "react";
import { HiChevronLeft, HiOutlineInformationCircle } from "react-icons/hi2";
import Avatar from "@/app/components/Avatar";
import AvatarGroup from "@/app/components/AvatarGroup";
import useActiveList from "@/app/hooks/useActiveList";
import useOtherUser from "@/app/hooks/useOtherUser";
import { SafeUser } from "@/app/libs/safeUser";
import ProfileDrawer from "./ProfileDrawer";

type Props = {
  conversation: Conversation & {
    users: SafeUser[];
  };
};

const Header = ({ conversation }: Props) => {
  const otherUser = useOtherUser(conversation);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { members } = useActiveList();
  const isActive = !!otherUser?.email && members.includes(otherUser.email);

  const title = conversation.name || otherUser?.name || "Deleted user";
  const status = conversation.isGroup
    ? `${conversation.users.length} members`
    : isActive
      ? "Online"
      : "Offline";

  return (
    <>
      <ProfileDrawer
        data={conversation}
        title={title}
        status={status}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
      <header className="flex items-center gap-3 border-b border-line bg-surface px-3 py-3 lg:px-6">
        <Link
          href="/conversations"
          className="icon-button lg:hidden"
          aria-label="Back to chats"
        >
          <HiChevronLeft className="h-6 w-6" />
        </Link>
        {conversation.isGroup ? (
          <AvatarGroup users={conversation.users} />
        ) : (
          <Avatar user={otherUser} />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-semibold">{title}</h1>
          <p className="text-sm text-muted">{status}</p>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="icon-button"
          aria-label="Chat details"
          title="Chat details"
        >
          <HiOutlineInformationCircle className="h-6 w-6" />
        </button>
      </header>
    </>
  );
};

export default Header;
