import { useSession } from "next-auth/react";
import { Members } from "pusher-js";
import { useEffect } from "react";
import { PRESENCE_CHANNEL } from "../libs/channels";
import { pusherClient } from "../libs/pusher";
import useActiveList from "./useActiveList";

type Member = { id: string };

// Joins the online list once signed in, and leaves it on sign-out
const useActiveChannel = () => {
  const { status } = useSession();
  const { set, remove, add } = useActiveList();

  useEffect(() => {
    if (status !== "authenticated") return;

    const channel = pusherClient.subscribe(PRESENCE_CHANNEL);

    channel.bind("pusher:subscription_succeeded", (members: Members) => {
      const ids: string[] = [];
      members.each((member: Member) => ids.push(member.id));
      set(ids);
    });
    channel.bind("pusher:member_added", (member: Member) => add(member.id));
    channel.bind("pusher:member_removed", (member: Member) =>
      remove(member.id),
    );

    return () => {
      channel.unbind();
      pusherClient.unsubscribe(PRESENCE_CHANNEL);
      set([]);
    };
  }, [status, add, remove, set]);
};

export default useActiveChannel;
