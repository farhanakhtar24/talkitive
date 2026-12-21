import { pusherServer } from "./pusher";

// By the time we push, the data is saved. A failed push must not turn a
// successful request into an error, so log it and carry on.
export const push = (channel: string, event: string, data: unknown) =>
  pusherServer
    .trigger(channel, event, data)
    .catch((error) => console.error(`Push failed: ${event}`, error));
