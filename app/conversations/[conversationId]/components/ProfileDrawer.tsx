"use client";
import { Dialog, Transition } from "@headlessui/react";
import { Conversation } from "@prisma/client";
import { format } from "date-fns";
import React, { Fragment, useState } from "react";
import { HiOutlineTrash, HiXMark } from "react-icons/hi2";
import Avatar from "@/app/components/Avatar";
import AvatarGroup from "@/app/components/AvatarGroup";
import useOtherUser from "@/app/hooks/useOtherUser";
import { SafeUser } from "@/app/libs/safeUser";
import ConfirmModal from "./ConfirmModal";

type Props = {
  data: Conversation & {
    users: SafeUser[];
  };
  title: string;
  status: string;
  isOpen: boolean;
  onClose: () => void;
};

const ProfileDrawer = ({ data, title, status, isOpen, onClose }: Props) => {
  const otherUser = useOtherUser(data);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
      />
      <Transition.Root show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" />
          </Transition.Child>
          <div className="fixed inset-y-0 right-0 flex w-full max-w-sm">
            <Transition.Child
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in duration-150"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="flex w-full flex-col overflow-y-auto border-l border-line bg-surface p-6">
                <button
                  type="button"
                  className="icon-button -mr-2 -mt-2 self-end"
                  onClick={onClose}
                  aria-label="Close"
                >
                  <HiXMark className="h-5 w-5" />
                </button>
                <div className="flex flex-col items-center text-center">
                  {data.isGroup ? (
                    <AvatarGroup users={data.users} />
                  ) : (
                    <Avatar user={otherUser} size="lg" />
                  )}
                  <Dialog.Title className="mt-4 font-display text-xl font-semibold">
                    {title}
                  </Dialog.Title>
                  <p className="text-sm text-muted">{status}</p>
                </div>

                {data.isGroup ? (
                  <ul className="mt-8 space-y-1">
                    {data.users.map((user) => (
                      <li
                        key={user.id}
                        className="flex items-center gap-3 py-2"
                      >
                        <Avatar user={user} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-[15px] font-medium">
                            {user.name}
                          </p>
                          <p className="truncate text-sm text-muted">
                            {user.email}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  otherUser && (
                    <dl className="mt-8 space-y-4 text-[15px]">
                      <div>
                        <dt className="text-sm text-muted">Email</dt>
                        <dd className="break-words">{otherUser.email}</dd>
                      </div>
                      <div>
                        <dt className="text-sm text-muted">Joined</dt>
                        <dd>
                          {format(new Date(otherUser.createdAt), "d MMMM yyyy")}
                        </dd>
                      </div>
                    </dl>
                  )
                )}

                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="mt-8 flex min-h-[44px] items-center gap-2 border-t border-line pt-6 text-sm font-semibold text-danger hover:underline"
                >
                  <HiOutlineTrash className="h-5 w-5" aria-hidden="true" />
                  Delete conversation
                </button>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>
    </>
  );
};

export default ProfileDrawer;
