import prisma from "@/app/libs/prismaDb";
import { attachUsers } from "@/app/libs/attachUsers";
import { safeUserSelect } from "@/app/libs/safeUser";
import getCurrentUser from "./getCurrentUser";

const getConversations = async () => {
  const currentUser = await getCurrentUser();

  if (!currentUser?.id) {
    return [];
  }

  const conversations = await prisma.conversation.findMany({
    orderBy: { lastMessageAt: "desc" },
    where: {
      userIds: {
        has: currentUser.id,
      },
    },
  });

  const [users, lastMessages] = await Promise.all([
    prisma.user.findMany({
      where: { id: { in: conversations.flatMap(({ userIds }) => userIds) } },
      select: safeUserSelect,
    }),
    // The list only shows the latest message of each conversation
    prisma.message.findMany({
      where: { conversationId: { in: conversations.map(({ id }) => id) } },
      orderBy: { createdAt: "desc" },
      distinct: ["conversationId"],
    }),
  ]);

  return conversations.map((conversation) => ({
    ...conversation,
    users: users.filter((user) => conversation.userIds.includes(user.id)),
    messages: lastMessages
      .filter((message) => message.conversationId === conversation.id)
      .map((message) => attachUsers(message, users)),
  }));
};

export default getConversations;
