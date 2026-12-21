// Pusher only checks access for channels starting with "private-" or
// "presence-". Access rules live in pages/api/pusher/auth.ts.
export const PRESENCE_CHANNEL = "presence-messenger";
export const USER_CHANNEL_PREFIX = "private-user-";
export const CONVERSATION_CHANNEL_PREFIX = "private-conversation-";

export const userChannel = (userId: string) =>
  `${USER_CHANNEL_PREFIX}${userId}`;

export const conversationChannel = (conversationId: string) =>
  `${CONVERSATION_CHANNEL_PREFIX}${conversationId}`;
