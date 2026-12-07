const person : {
    name : string;
    age : number;
    isStudent : boolean;
} = {
    name : "navya",
    age : 30,
    isStudent : true,
}
console.log ( person.age); //dot notation
console.log (person["name"]); //bracket notation

//modifying properites
person.name = "navyaKP";
console.log(person.name);

//shorthand property name
const name = "hello";
const age = 20;
const user = {name, age};
console.log(user); //{name : "hello", age: 20}

//computed property name
const key =  "email";
const employee = {
    name : "navya",
    [key]: "navya@example.com"
}
console.log(employee); //{ name: 'navya', email: 'navya@example.com' }

//Nested objects
const company : {
    name : string;
    address : {
        street : string;
        city : string;
        zipcode: number;
    }
    employee_id : number;
} = {
    name : "tec",
    address : {
        street : "hunuman",
        city : "ban",
        zipcode: 1234,
    },
    employee_id: 122,
}
console.log(company.name);
console.log(company.address);
console.log(company.employee_id);