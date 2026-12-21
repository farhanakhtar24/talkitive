import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import { conversationChannel, userChannel } from "@/app/libs/channels";
import { errorResponse } from "@/app/libs/parseBody";
import prisma from "@/app/libs/prismaDb";
import { push } from "@/app/libs/push";
import { safeUserSelect } from "@/app/libs/safeUser";
import { isObjectId } from "@/app/libs/schemas";

interface IParams {
  conversationId: string;
}

export async function POST(
  request: Request,
  { params }: { params: Promise<IParams> },
) {
  try {
    const { conversationId } = await params;
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse("Please sign in again", 401);
    if (!isObjectId(conversationId)) {
      return errorResponse("Conversation not found", 404);
    }

    const conversation = await prisma.conversation.findFirst({
      where: { id: conversationId, userIds: { has: currentUser.id } },
      select: { id: true },
    });

    if (!conversation) return errorResponse("Conversation not found", 404);

    const lastMessage = await prisma.message.findFirst({
      where: { conversationId },
      orderBy: { createdAt: "desc" },
      select: { id: true, seenIds: true },
    });

    // Nothing to do when the chat is empty or this user has already seen it
    if (!lastMessage || lastMessage.seenIds.includes(currentUser.id)) {
      return NextResponse.json({ updated: false });
    }

    const updatedMessage = await prisma.message.update({
      where: { id: lastMessage.id },
      data: { seen: { connect: { id: currentUser.id } } },
      include: {
        seen: { select: safeUserSelect },
        sender: { select: safeUserSelect },
      },
    });

    await Promise.all([
      push(userChannel(currentUser.id), "conversation:update", {
        id: conversationId,
        messages: [updatedMessage],
      }),
      push(
        conversationChannel(conversationId),
        "message:update",
        updatedMessage,
      ),
    ]);

    return NextResponse.json({ updated: true });
  } catch (error) {
    console.error("Marking as seen failed", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
