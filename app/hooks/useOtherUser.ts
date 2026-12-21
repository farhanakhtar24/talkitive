import { useCurrentUser } from "../context/CurrentUserContext";
import { SafeUser } from "../libs/safeUser";

// The other person in a one-to-one chat. Undefined if their account is gone.
const useOtherUser = (conversation: {
  users: SafeUser[];
}): SafeUser | undefined => {
  const currentUser = useCurrentUser();

  return conversation.users.find((user) => user.id !== currentUser.id);
};

export default useOtherUser;
