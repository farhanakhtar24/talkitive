import { usePathname } from "next/navigation";
import { HiChatBubbleLeftRight, HiUsers } from "react-icons/hi2";

const useRoutes = () => {
  const pathName = usePathname();

  return [
    {
      label: "Chats",
      href: "/conversations",
      icon: HiChatBubbleLeftRight,
      active: !!pathName?.startsWith("/conversations"),
    },
    {
      label: "People",
      href: "/users",
      icon: HiUsers,
      active: pathName === "/users",
    },
  ];
};

export default useRoutes;
