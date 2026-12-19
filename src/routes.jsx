import React from "react";
import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layout/RootLayout";
import Dashboard from "./pages/Dashboard/Dashboard"
import Users from "./pages/Users/Users"
import Products from "./pages/Products/Products"
import Tickets from "./pages/Tickets/Tickets"
import Comments from "./pages/Comments/Comments"

function routes() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: "users",
          element: <Users />,
        },
        {
          path: "products",
          element: <Products />,
        },
        {
          path: "tickets",
          element: <Tickets />,
        },
        {
          path: "comments",
          element: <Comments />,
        },
      ],
    },
  ]);

  return router;
}

export default routes;
