import prisma from "@/app/libs/prismaDb";
import { safeUserSelect } from "@/app/libs/safeUser";
import getSession from "./getSession";

const getUsers = async () => {
  const session = await getSession();

  if (!session?.user?.email) return [];

  return prisma.user.findMany({
    where: { NOT: { email: session.user.email } },
    orderBy: { createdAt: "desc" },
    select: safeUserSelect,
  });
};

export default getUsers;
