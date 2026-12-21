"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import Avatar from "@/app/components/Avatar";
import { Spinner } from "@/app/components/Button";
import { getErrorMessage } from "@/app/libs/getErrorMessage";
import { SafeUser } from "@/app/libs/safeUser";

type Props = {
  data: SafeUser;
};

const UserBox = ({ data }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const openChat = async () => {
    setIsLoading(true);

    try {
      const res = await axios.post("/api/conversations", { userId: data.id });
      router.push(`/conversations/${res.data.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={openChat}
      disabled={isLoading}
      className="flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-raised"
    >
      <Avatar user={data} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold">
          {data.name || "No name"}
        </span>
        <span className="block truncate text-sm text-muted">{data.email}</span>
      </span>
      {isLoading && <Spinner />}
    </button>
  );
};

export default UserBox;
