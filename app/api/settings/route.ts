import { NextResponse } from "next/server";
import getCurrentUser from "@/app/actions/getCurrentUser";
import { errorResponse, parseBody } from "@/app/libs/parseBody";
import prisma from "@/app/libs/prismaDb";
import { safeUserSelect } from "@/app/libs/safeUser";
import { settingsSchema } from "@/app/libs/schemas";

export async function POST(request: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return errorResponse("Please sign in again", 401);

    const { data, error } = await parseBody(request, settingsSchema);
    if (error) return error;

    const updatedUser = await prisma.user.update({
      where: { id: currentUser.id },
      data: { name: data.name, image: data.image },
      select: safeUserSelect,
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("Settings update failed", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
