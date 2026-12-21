import prisma from "@/app/libs/prismaDb";
import { attachUsers } from "@/app/libs/attachUsers";
import { safeUserSelect } from "@/app/libs/safeUser";
import { isObjectId } from "@/app/libs/schemas";
import getCurrentUser from "./getCurrentUser";

const getMessages = async (conversationId: string) => {
  const currentUser = await getCurrentUser();

  if (!currentUser || !isObjectId(conversationId)) return [];

  const messages = await prisma.message.findMany({
    where: {
      conversationId: conversationId,
      conversation: { userIds: { has: currentUser.id } },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  const userIds = new Set(
    messages.flatMap((message) => [message.senderId, ...message.seenIds]),
  );
  const users = await prisma.user.findMany({
    where: { id: { in: Array.from(userIds) } },
    select: safeUserSelect,
  });

  return messages.map((message) => attachUsers(message, users));
};

export default getMessages;
