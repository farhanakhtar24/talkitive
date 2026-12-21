import { NextResponse } from "next/server";
import { z } from "zod";

type Result<T> =
  | { data: T; error?: undefined }
  | { data?: undefined; error: NextResponse };

export const errorResponse = (message: string, status: number) =>
  NextResponse.json({ error: message }, { status });

// Validates a JSON body and returns either the data or a ready 400 response
export const parseBody = async <T extends z.ZodType>(
  request: Request,
  schema: T,
): Promise<Result<z.infer<T>>> => {
  const body = await request.json().catch(() => null);
  const result = schema.safeParse(body);

  if (!result.success) {
    return {
      error: errorResponse(
        result.error.issues[0]?.message ?? "Invalid request",
        400,
      ),
    };
  }

  return { data: result.data };
};
