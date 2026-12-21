import { cache } from "react";
import prisma from "@/app/libs/prismaDb";
import { safeUserSelect } from "@/app/libs/safeUser";
import getSession from "./getSession";

// Returns null when signed out or when the account no longer exists. Database
// errors are thrown, so an outage is never mistaken for a missing user.
// cache() shares one lookup between the layout and page of a request.
const getCurrentUser = cache(async () => {
  const session = await getSession();

  if (!session?.user?.email) return null;

  return prisma.user.findUnique({
    where: { email: session.user.email },
    select: safeUserSelect,
  });
});

export default getCurrentUser;
