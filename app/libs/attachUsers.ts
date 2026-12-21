import { Message } from "@prisma/client";
import { SafeUser } from "./safeUser";

// Fills in sender and seen from users that are already loaded. Prisma's
// `include` would make a separate database round trip for each of them.
export const attachUsers = (message: Message, users: SafeUser[]) => ({
  ...message,
  sender: users.find((user) => user.id === message.senderId),
  seen: users.filter((user) => message.seenIds.includes(user.id)),
});
