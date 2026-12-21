"use client";
import axios from "axios";
import { signOut } from "next-auth/react";
import { CldUploadButton } from "next-cloudinary";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useCurrentUser } from "@/app/context/CurrentUserContext";
import { getErrorMessage } from "@/app/libs/getErrorMessage";
import Avatar from "../Avatar";
import Button from "../Button";
import Input from "../Inputs/Input";
import Modal from "../Modal";
import ThemeToggle from "./ThemeToggle";

type Props = {
  isOpen?: boolean;
  onClose: () => void;
};

const SettingsModal = ({ onClose, isOpen }: Props) => {
  const currentUser = useCurrentUser();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const saved = { name: currentUser.name, image: currentUser.image };
  const {
    setValue,
    watch,
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<FieldValues>({ defaultValues: saved });

  const close = () => {
    onClose();
    reset(saved);
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setIsLoading(true);
    try {
      await axios.post("/api/settings", data);
      reset(data);
      router.refresh();
      onClose();
      toast.success("Profile saved");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={close} title="Your profile">
      {/* Outside the form, because the upload button would submit it */}
      <div className="mb-6 flex items-center gap-4">
        <Avatar
          user={{ ...currentUser, image: watch("image") }}
          size="lg"
          showStatus={false}
        />
        <div className="min-w-0">
          <p className="truncate text-sm text-muted">{currentUser.email}</p>
          <CldUploadButton
            options={{ maxFiles: 1 }}
            onSuccess={(result: any) => {
              if (result?.info?.secure_url) {
                setValue("image", result.info.secure_url);
              }
            }}
            uploadPreset="knbupfj7"
            className="mt-1 text-sm font-semibold text-accent hover:underline"
          >
            Change photo
          </CldUploadButton>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          label="Name"
          id="name"
          autoComplete="name"
          disabled={isLoading}
          errors={errors}
          register={register}
          rules={{ required: "Enter your name" }}
        />
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={close} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="submit" loading={isLoading}>
            Save
          </Button>
        </div>
      </form>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/" })}
          className="min-h-[44px] text-sm font-semibold text-danger hover:underline"
        >
          Sign out
        </button>
        <ThemeToggle />
      </div>
    </Modal>
  );
};

export default SettingsModal;
