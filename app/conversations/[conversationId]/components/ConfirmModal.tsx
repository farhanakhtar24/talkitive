"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";
import Button from "@/app/components/Button";
import Modal from "@/app/components/Modal";
import useConversation from "@/app/hooks/useConversation";
import { getErrorMessage } from "@/app/libs/getErrorMessage";

type Props = {
  isOpen?: boolean;
  onClose: () => void;
};

const ConfirmModal = ({ onClose, isOpen }: Props) => {
  const router = useRouter();
  const { conversationId } = useConversation();
  const [isLoading, setIsLoading] = useState(false);

  const onDelete = async () => {
    setIsLoading(true);
    try {
      await axios.delete(`/api/conversations/${conversationId}`);
      onClose();
      router.push("/conversations");
      router.refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete this conversation?">
      <p className="text-[15px] leading-relaxed text-muted">
        This deletes every message for everyone in the chat. You can&apos;t undo
        it.
      </p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" disabled={isLoading} onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" loading={isLoading} onClick={onDelete}>
          Delete
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
