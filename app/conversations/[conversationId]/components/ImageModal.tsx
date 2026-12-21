"use client";
import Image from "next/image";
import React from "react";
import Modal from "@/app/components/Modal";

type Props = {
  src: string;
  isOpen?: boolean;
  onClose: () => void;
};

const ImageModal = ({ onClose, src, isOpen }: Props) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Photo">
    <div className="relative h-[60vh] w-full">
      <Image
        className="object-contain"
        fill
        sizes="(min-width: 640px) 448px, 100vw"
        alt="Shared photo"
        src={src}
      />
    </div>
  </Modal>
);

export default ImageModal;
