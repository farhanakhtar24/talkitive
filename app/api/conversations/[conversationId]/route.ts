import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import { userChannel } from "@/app/libs/channels";
import { errorResponse } from "@/app/libs/parseBody";
import prisma from "@/app/libs/prismaDb";
import { push } from "@/app/libs/push";
import { isObjectId } from "@/app/libs/schemas";

interface IParams {
  conversationId: string;
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<IParams> },
) {
  try {
    const { conversationId } = await params;
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse("Please sign in again", 401);

    const conversation =
      isObjectId(conversationId) &&
      (await prisma.conversation.findFirst({
        where: { id: conversationId, userIds: { has: currentUser.id } },
        select: { id: true, userIds: true },
      }));

    if (!conversation) return errorResponse("Conversation not found", 404);

    await prisma.conversation.deleteMany({
      where: { id: conversationId, userIds: { has: currentUser.id } },
    });

    await Promise.all(
      conversation.userIds.map((userId) =>
        push(userChannel(userId), "conversation:remove", {
          id: conversationId,
        }),
      ),
    );

    return NextResponse.json({ id: conversationId });
  } catch (error) {
    console.error("Deleting conversation failed", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
