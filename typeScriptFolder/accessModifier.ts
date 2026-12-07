class Employee{  //employee is class name
    name = "navya";  //public access modifier
    role = "automation tester";  //public access modifier
    private city = "bangalore"; //private access modifier
    protected company = "xyz";  //protected access modifier

     aMethod() {
        console.log(this.name); 
       console.log(this.role);
       console.log(this.city);
       console.log(this.company);
     
    }

     private bMethod() {
        console.log(this.name); 
       console.log(this.role);
       console.log(this.city);
     
    }
}

let emp1 = new Employee(); //object creation, emp1 is reference variable, if we want to use any class memebers than use object creation
emp1.aMethod();
console.log(emp1.name); // no concept of method if we use like this
//emp1.bMethod(); //cannot access outside class

