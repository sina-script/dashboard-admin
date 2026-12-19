import React from "react";
import { RouterProvider, ScrollRestoration } from "react-router";
import routes from "./routes";

function App() {
  return (
    <div>
      <RouterProvider router={routes}>
        <ScrollRestoration />
      </RouterProvider>
    </div>
  );
}

export default App;
