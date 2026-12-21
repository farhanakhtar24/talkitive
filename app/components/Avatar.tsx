"use client";
import clsx from "clsx";
import Image from "next/image";
import React from "react";
import useActiveList from "../hooks/useActiveList";
import { SafeUser } from "../libs/safeUser";

const SIZES = {
  xs: { box: "h-6 w-6 text-[10px]", pixels: 24 },
  sm: { box: "h-8 w-8 text-xs", pixels: 32 },
  md: { box: "h-11 w-11 text-sm", pixels: 44 },
  lg: { box: "h-20 w-20 text-2xl", pixels: 80 },
};

const TINTS = [
  "bg-[#d9e4dc] text-[#23452f]",
  "bg-[#f3dccf] text-[#6b2d12]",
  "bg-[#d8e1ee] text-[#213f66]",
  "bg-[#ecdbe6] text-[#5d2648]",
  "bg-[#efe5c4] text-[#574508]",
  "bg-[#d5e8e8] text-[#17494b]",
];

const getInitials = (name?: string | null) =>
  (name ?? "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase() || "?";

// The same person always gets the same colour
const getTint = (id = "") =>
  TINTS[
    Array.from(id).reduce((sum, char) => sum + char.charCodeAt(0), 0) %
      TINTS.length
  ];

type Props = {
  user?: SafeUser;
  size?: keyof typeof SIZES;
  showStatus?: boolean;
};

const Avatar = ({ user, size = "md", showStatus = true }: Props) => {
  const { members } = useActiveList();
  const isActive = showStatus && !!user?.email && members.includes(user.email);
  const { box, pixels } = SIZES[size];

  return (
    <div className="relative shrink-0">
      <div
        className={clsx(
          "relative flex items-center justify-center overflow-hidden rounded-full font-semibold",
          box,
          getTint(user?.id),
        )}
      >
        {user?.image ? (
          <Image
            alt=""
            src={user.image}
            width={pixels}
            height={pixels}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{getInitials(user?.name)}</span>
        )}
      </div>
      {isActive && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-online ring-2 ring-surface">
          <span className="sr-only">Online</span>
        </span>
      )}
    </div>
  );
};

export default Avatar;
