import { Prisma } from "@prisma/client";

// The only user fields that may leave the server. Always load users with this
// select so hashedPassword never reaches a browser or a Pusher event.
export const safeUserSelect = {
  id: true,
  name: true,
  email: true,
  image: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

export type SafeUser = Prisma.UserGetPayload<{ select: typeof safeUserSelect }>;
