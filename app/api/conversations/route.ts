import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import { userChannel } from "@/app/libs/channels";
import { errorResponse, parseBody } from "@/app/libs/parseBody";
import prisma from "@/app/libs/prismaDb";
import { push } from "@/app/libs/push";
import { safeUserSelect } from "@/app/libs/safeUser";
import { directSchema, groupSchema } from "@/app/libs/schemas";

const createConversation = async (
  userIds: string[],
  group?: { name: string },
) => {
  const conversation = await prisma.conversation.create({
    data: {
      ...(group && { name: group.name, isGroup: true }),
      users: { connect: userIds.map((id) => ({ id })) },
    },
    include: { users: { select: safeUserSelect } },
  });

  await Promise.all(
    conversation.users.map((user) =>
      push(userChannel(user.id), "conversation:new", conversation),
    ),
  );

  return conversation;
};

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse("Please sign in again", 401);

    const isGroup = await request
      .clone()
      .json()
      .then((body) => body?.isGroup === true)
      .catch(() => false);

    if (isGroup) {
      const { data, error } = await parseBody(request, groupSchema);
      if (error) return error;

      const userIds = Array.from(new Set([...data.memberIds, currentUser.id]));
      if (userIds.length < 3) {
        return errorResponse("Choose at least 2 people", 400);
      }

      return NextResponse.json(
        await createConversation(userIds, { name: data.name }),
      );
    }

    const { data, error } = await parseBody(request, directSchema);
    if (error) return error;

    if (data.userId === currentUser.id) {
      return errorResponse("You can't start a chat with yourself", 400);
    }

    const existing = await prisma.conversation.findFirst({
      where: {
        OR: [
          { userIds: { equals: [currentUser.id, data.userId] } },
          { userIds: { equals: [data.userId, currentUser.id] } },
        ],
      },
    });

    return NextResponse.json(
      existing ?? (await createConversation([data.userId, currentUser.id])),
    );
  } catch (error) {
    console.error("Creating conversation failed", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
