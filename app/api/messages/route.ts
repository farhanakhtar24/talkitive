import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import { conversationChannel, userChannel } from "@/app/libs/channels";
import { errorResponse, parseBody } from "@/app/libs/parseBody";
import prisma from "@/app/libs/prismaDb";
import { push } from "@/app/libs/push";
import { safeUserSelect } from "@/app/libs/safeUser";
import { messageSchema } from "@/app/libs/schemas";

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse("Please sign in again", 401);

    const { data, error } = await parseBody(request, messageSchema);
    if (error) return error;

    const { conversationId, message, image, clientId } = data;

    const conversation = await prisma.conversation.findFirst({
      where: { id: conversationId, userIds: { has: currentUser.id } },
      select: { userIds: true },
    });

    if (!conversation) {
      return errorResponse("You're not in this conversation", 403);
    }

    const newMessage = await prisma.message.create({
      data: {
        body: message,
        image,
        conversation: { connect: { id: conversationId } },
        sender: { connect: { id: currentUser.id } },
        seen: { connect: { id: currentUser.id } },
      },
      include: {
        seen: { select: safeUserSelect },
        sender: { select: safeUserSelect },
      },
    });

    await Promise.all([
      prisma.conversation.update({
        where: { id: conversationId },
        data: { lastMessageAt: newMessage.createdAt },
        select: { id: true },
      }),
      push(conversationChannel(conversationId), "messages:new", {
        ...newMessage,
        clientId,
      }),
      ...conversation.userIds.map((userId) =>
        push(userChannel(userId), "conversation:update", {
          id: conversationId,
          messages: [newMessage],
        }),
      ),
    ]);

    return NextResponse.json(newMessage);
  } catch (error) {
    console.error("Sending message failed", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
