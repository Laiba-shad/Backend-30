import express from "express";
import { EmployeeType } from "../types/type";
const app = express();

const employees: EmployeeType[] = [
  {
    id: 1,
    name: "laiba",
    age: 30,
    adress: {
      city: "lahore",
      country: "PAKISTAN",
    },
  },
  {
    id: 2,
    name: "laiba",
    age: 30,
    adress: {
      city: "lahore",
      country: "PAKISTAN",
    },
  },
  {
    id: 3,
    name: "laiba",
    age: 30,
    adress: {
      city: "lahore",
      country: "PAKISTAN",
    },
  },
];
const PORT = process.env.PORT || 3000;

app.get("/employees/:id", (req, res) => {
  const emp_id = Number(req.params.id);
  console.log(emp_id);
  const employee = employees.find((emp) => {
    return emp.id == emp_id;
  });
  //   res.send(employee);
  if (!employees) {
    return res.status(404).send("Employee not found");
  }
  return res.status(200).send(employee);
});
app.delete("/employees/:id", (req, res) => {
  const emp_id = Number(req.params.id)

});


app.listen(PORT, () => {
  console.log("Server is listening");
});

const filter = (id: number) => {
  employees.filter((emp) => {
    return emp.id === id;
  });
};
// console.log(filter);
// const employeeDelete = (id:number) => {
//   employees.splice(1,2)
// }
