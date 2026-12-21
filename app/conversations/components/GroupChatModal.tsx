"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Avatar from "@/app/components/Avatar";
import Button from "@/app/components/Button";
import Input from "@/app/components/Inputs/Input";
import SearchInput from "@/app/components/Inputs/SearchInput";
import Modal from "@/app/components/Modal";
import { getErrorMessage } from "@/app/libs/getErrorMessage";
import { SafeUser } from "@/app/libs/safeUser";

type Props = {
  users: SafeUser[];
  isOpen?: boolean;
  onClose: () => void;
};

const GroupChatModal = ({ users, onClose, isOpen }: Props) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [memberIds, setMemberIds] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FieldValues>({ defaultValues: { name: "" } });

  const close = () => {
    onClose();
    reset();
    setMemberIds([]);
    setQuery("");
  };

  const toggle = (id: string) =>
    setMemberIds((current) =>
      current.includes(id)
        ? current.filter((memberId) => memberId !== id)
        : [...current, id],
    );

  const onSubmit: SubmitHandler<FieldValues> = async ({ name }) => {
    setIsLoading(true);
    try {
      const res = await axios.post("/api/conversations", {
        isGroup: true,
        name,
        memberIds,
      });
      close();
      router.push(`/conversations/${res.data.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  const search = query.trim().toLowerCase();
  const visible = users.filter(({ name, email }) =>
    `${name ?? ""} ${email ?? ""}`.toLowerCase().includes(search),
  );

  return (
    <Modal isOpen={isOpen} onClose={close} title="New group">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          disabled={isLoading}
          label="Group name"
          id="name"
          errors={errors}
          register={register}
          rules={{ required: "Give the group a name" }}
        />
        <fieldset className="mt-5" disabled={isLoading}>
          <legend className="mb-1.5 text-sm font-medium">
            Members{" "}
            <span className="font-normal text-muted">
              {memberIds.length
                ? `(${memberIds.length} chosen)`
                : "(choose at least 2)"}
            </span>
          </legend>
          <SearchInput
            label="Search people"
            value={query}
            onChange={setQuery}
          />
          <div className="-mx-2 mt-2 max-h-60 overflow-y-auto">
            {visible.map((user) => (
              <label
                key={user.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl p-2 hover:bg-raised"
              >
                <Avatar user={user} size="sm" showStatus={false} />
                <span className="min-w-0 flex-1 truncate text-[15px]">
                  {user.name || user.email}
                </span>
                <input
                  type="checkbox"
                  checked={memberIds.includes(user.id)}
                  onChange={() => toggle(user.id)}
                  className="mr-1 h-5 w-5 accent-[rgb(var(--accent))]"
                />
              </label>
            ))}
            {!visible.length && (
              <p className="p-4 text-center text-sm text-muted">No one found</p>
            )}
          </div>
        </fieldset>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" disabled={isLoading} onClick={close}>
            Cancel
          </Button>
          <Button
            type="submit"
            loading={isLoading}
            disabled={memberIds.length < 2}
          >
            Create group
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default GroupChatModal;
