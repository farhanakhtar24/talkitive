import prisma from "@/app/libs/prismaDb";
import { safeUserSelect } from "@/app/libs/safeUser";
import { isObjectId } from "@/app/libs/schemas";
import getCurrentUser from "./getCurrentUser";

const getConversationById = async (conversationId: string) => {
  const currentUser = await getCurrentUser();

  if (!currentUser || !isObjectId(conversationId)) return null;

  return prisma.conversation.findFirst({
    where: { id: conversationId, userIds: { has: currentUser.id } },
    include: { users: { select: safeUserSelect } },
  });
};

export default getConversationById;
