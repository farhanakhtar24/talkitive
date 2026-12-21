import { z } from "zod";
import { isAllowedImageUrl } from "./imageUrl";
import { MESSAGE_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "./limits";

const OBJECT_ID = /^[a-f\d]{24}$/i;

export const isObjectId = (value: string) => OBJECT_ID.test(value);

const objectId = z.string().regex(OBJECT_ID, "Invalid ID");
const name = z
  .string()
  .trim()
  .min(1, "Enter a name")
  .max(60, "Use 60 characters or fewer");
const imageUrl = z.string().refine(isAllowedImageUrl, "Unsupported image");

export const registerSchema = z.object({
  name,
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address")),
  // bcrypt ignores everything after 72 bytes
  password: z
    .string()
    .min(
      PASSWORD_MIN_LENGTH,
      `Use at least ${PASSWORD_MIN_LENGTH} characters for your password`,
    )
    .max(72, "Use 72 characters or fewer for your password"),
});

export const settingsSchema = z.object({
  name,
  image: imageUrl.nullish(),
});

export const messageSchema = z
  .object({
    conversationId: objectId,
    message: z
      .string()
      .trim()
      .max(
        MESSAGE_MAX_LENGTH,
        `Messages can be up to ${MESSAGE_MAX_LENGTH} characters`,
      )
      .optional(),
    image: imageUrl.optional(),
    clientId: z.string().max(64).optional(),
  })
  .refine(({ message, image }) => message || image, "Write a message first");

export const groupSchema = z.object({
  isGroup: z.literal(true),
  name,
  memberIds: z
    .array(objectId)
    .min(2, "Choose at least 2 people")
    .max(50, "Groups can have up to 50 people"),
});

export const directSchema = z.object({ userId: objectId });
