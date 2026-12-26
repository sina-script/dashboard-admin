import { FiUsers } from "react-icons/fi";
import { VscPackage } from "react-icons/vsc";
import { LuTicket } from "react-icons/lu";
import { FaRegComment } from "react-icons/fa";

const generateSummariesData = (
  usersMember = 0,
  productsMember = 0,
  ticketsMember = 0,
  commentsMember = 0,
) => {
  return [
    {
      id: 1,
      title: "users",
      member: usersMember,
      Icon: FiUsers,
    },
    {
      id: 2,
      title: "products",
      member: productsMember,
      Icon: VscPackage,
    },
    {
      id: 3,
      title: "tickets",
      member: ticketsMember,
      Icon: LuTicket,
    },
    {
      id: 4,
      title: "comments",
      member: commentsMember,
      Icon: FaRegComment,
    },
  ];
};

const generateChartsData = (
  usersValue = 0,
  productsValue = 0,
  ticketsValue = 0,
  commentsValue = 0,
) => {
  return [
    {
      name: "users",
      value: usersValue,
    },
    {
      name: "products",
      value: productsValue,
    },
    {
      name: "tickets",
      value: ticketsValue,
    },
    {
      name: "comments",
      value: commentsValue,
    },
  ];
};

export { generateSummariesData, generateChartsData };
