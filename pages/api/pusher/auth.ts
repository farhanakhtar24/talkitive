import { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import prisma from "@/app/libs/prismaDb";
import { pusherServer } from "@/app/libs/pusher";
import {
  CONVERSATION_CHANNEL_PREFIX,
  PRESENCE_CHANNEL,
  USER_CHANNEL_PREFIX,
} from "@/app/libs/channels";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

const canJoinChannel = async (email: string, channel: string) => {
  if (channel.startsWith(USER_CHANNEL_PREFIX)) {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    return user?.id === channel.slice(USER_CHANNEL_PREFIX.length);
  }

  if (channel.startsWith(CONVERSATION_CHANNEL_PREFIX)) {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    });

    if (!user) return false;

    const conversation = await prisma.conversation.findFirst({
      where: {
        id: channel.slice(CONVERSATION_CHANNEL_PREFIX.length),
        userIds: { has: user.id },
      },
      select: { id: true },
    });

    return !!conversation;
  }

  return false;
};

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse,
) {
  const session = await getServerSession(request, response, authOptions);
  const email = session?.user?.email;

  if (!email) {
    response.status(401).end();
    return;
  }

  const socketId = request.body?.socket_id;
  const channel = request.body?.channel_name;

  if (typeof socketId !== "string" || typeof channel !== "string") {
    response.status(400).end();
    return;
  }

  try {
    if (channel === PRESENCE_CHANNEL) {
      response.send(
        pusherServer.authorizeChannel(socketId, channel, { user_id: email }),
      );
      return;
    }

    if (await canJoinChannel(email, channel)) {
      response.send(pusherServer.authorizeChannel(socketId, channel));
      return;
    }
  } catch (error) {
    console.log(error, "ERROR_PUSHER_AUTH");
  }

  response.status(403).end();
}
