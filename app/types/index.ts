import { Conversation, Message } from "@prisma/client";
import { SafeUser } from "@/app/libs/safeUser";

export type FullMessageType = Message & {
  sender?: SafeUser;
  seen: SafeUser[];
  clientId?: string;
};

export type FullConversationType = Conversation & {
  users: SafeUser[];
  messages: FullMessageType[];
};
