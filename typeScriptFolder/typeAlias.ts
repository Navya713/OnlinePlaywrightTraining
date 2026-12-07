type UserName = string; //string is existing typescript type, TYPE keyword used to create the alias

let user:UserName = "Navya";
console.log(user);

type Employee = {
    name : string;
    role : string;
}
let emp:Employee = {
    name :"navya",
    role : "QA",
}
console.log(emp.name);