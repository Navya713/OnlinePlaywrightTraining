class Employee{  //employee is class name
    name = "navya";  //property of class
    role = "automation tester";  //property of class or member variable

     aMethod() {
        console.log(this.name);  //this is using to refer the current object property 
       console.log(this.role);
       let city = "banga";
       console.log(city);
    }
}

let emp1 = new Employee(); //object creation, emp1 is reference variable, if we want to use any class memebers than use object creation
emp1.aMethod();
console.log(emp1.name); // no concept of method if we use like this

