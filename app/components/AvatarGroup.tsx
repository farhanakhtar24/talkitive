"use client";
import React from "react";
import { useCurrentUser } from "../context/CurrentUserContext";
import { SafeUser } from "../libs/safeUser";
import Avatar from "./Avatar";

type Props = { users?: SafeUser[] };

const AvatarGroup = ({ users = [] }: Props) => {
  const currentUser = useCurrentUser();
  const others = users.filter(({ id }) => id !== currentUser.id);

  return (
    <div className="relative h-11 w-11 shrink-0" aria-hidden="true">
      {others.slice(0, 2).map((user, index) => (
        <div
          key={user.id}
          className={
            index === 0
              ? "absolute left-0 top-0"
              : "absolute bottom-0 right-0 rounded-full ring-2 ring-surface"
          }
        >
          <Avatar
            user={user}
            size={index === 0 ? "sm" : "xs"}
            showStatus={false}
          />
        </div>
      ))}
    </div>
  );
};

export default AvatarGroup;
