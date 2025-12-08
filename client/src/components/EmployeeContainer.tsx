import React from "react";
import EmployeeList from "./EmployeeList";

const EmployeeContainer = () => {
  return (
    <div className="">
      <EmployeeList />
      {/* EMPLOYEE SIBBLING */}
      <button className="bg-blue-500">Add User</button>
      <button className="bg-rose-400">Delete User</button>
    </div>
  );
};

export default EmployeeContainer;
