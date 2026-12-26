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

export default generateChartsData;
