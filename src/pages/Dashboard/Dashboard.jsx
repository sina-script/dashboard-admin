import React from "react";
import Header from "../../components/commons/Header/Header";
import Summaries from "../../components/commons/Summaries/Summaries";
import Charts from "../../components/commons/Charts/Charts";
import LastProductsTable from "../../features/LastProductsTable/LastProductsTable";

function Dashboard() {
  return (
    <>
      <Header title="Dashbord" buttonValue="Insert User" path="users" />
      <Summaries />
      <Charts />
      <LastProductsTable />
    </>
  );
}

export default Dashboard;
