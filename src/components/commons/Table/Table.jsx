import React from "react";
import TableHeader from "./components/TableHeader/TableHeader";

function Table({ title, button = null }) {
  return (
    <div>
      <TableHeader title={title} button={button} />

      {/* <TableBody /> */}
    </div>
  );
}

export default Table;
