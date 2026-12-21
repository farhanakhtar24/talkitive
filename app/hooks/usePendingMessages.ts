import { create } from "zustand";
import { FullMessageType } from "../types";

// Messages shown straight away while the server is still saving them
type PendingMessagesStore = {
  pending: FullMessageType[];
  add: (message: FullMessageType) => void;
  confirm: (clientId: string, saved: FullMessageType) => void;
  remove: (clientId: string) => void;
};

const usePendingMessages = create<PendingMessagesStore>((set) => ({
  pending: [],
  add: (message) => set((state) => ({ pending: [...state.pending, message] })),
  confirm: (clientId, saved) =>
    set((state) => ({
      pending: state.pending.map((message) =>
        message.clientId === clientId ? { ...saved, clientId } : message,
      ),
    })),
  remove: (clientId) =>
    set((state) => ({
      pending: state.pending.filter((message) => message.clientId !== clientId),
    })),
}));

export default usePendingMessages;
