import { RiDashboardHorizontalLine } from "react-icons/ri";
import { FiUsers } from "react-icons/fi";
import { VscPackage } from "react-icons/vsc";
import { LuTicket } from "react-icons/lu";
import { FaRegComment } from "react-icons/fa";

export default [
  {
    id: 1,
    route:"/",
    title: "Dashboard",
    icon: <RiDashboardHorizontalLine />,
  },
  {
    id: 2,
    route:"users",
    title: "Users",
    icon: <FiUsers />,
  },
  {
    id: 3,
    route:"products",
    title: "Products",
    icon: <VscPackage />,
  },
  {
    id: 4,
    route:"tickets",
    title: "Tickets",
    icon: <LuTicket />,
  },
  {
    id: 5,
    route:"comments",
    title: "Dashboard",
    icon: <FaRegComment />,
  },
];
