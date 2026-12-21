import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { errorResponse, parseBody } from "@/app/libs/parseBody";
import prisma from "@/app/libs/prismaDb";
import { safeUserSelect } from "@/app/libs/safeUser";
import { registerSchema } from "@/app/libs/schemas";

const EMAIL_TAKEN = "An account with this email already exists";

export async function POST(request: Request) {
  const { data, error } = await parseBody(request, registerSchema);
  if (error) return error;

  try {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
      select: { id: true },
    });

    if (existing) return errorResponse(EMAIL_TAKEN, 409);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        hashedPassword: await bcrypt.hash(data.password, 12),
      },
      select: safeUserSelect,
    });

    return NextResponse.json(user);
  } catch (error) {
    // Two sign-ups with the same email at the same moment
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return errorResponse(EMAIL_TAKEN, 409);
    }

    console.error("Register failed", error);
    return errorResponse("Something went wrong. Please try again.", 500);
  }
}
