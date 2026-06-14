import { useState } from "react";

import Users from "./pages/Users";
import Departments from "./pages/Departments";
import Courses from "./pages/Courses";

export default function App() {
  const [tab, setTab] =
    useState("users");

  return (
    <>
      {tab === "users" && <Users />}
      {tab === "departments" && (
        <Departments />
      )}
      {tab === "courses" && <Courses />}
    </>
  );
}