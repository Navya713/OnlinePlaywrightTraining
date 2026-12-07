class EmployeeConstructor{  
    ename : string;
    role : string;
    age : number;
    
     constructor(a : string, b:string, c:number) {
        this.ename = a; 
        this.role = b;
        this.age = c; 
      
    }
}

let emp1 = new EmployeeConstructor("nag", "QA", 35); //constructor getting called in background
let emp2 = new EmployeeConstructor("benak" , "student", 3);

console.log(emp1.ename);
console.log(emp2.role); //benak
console.log(emp1); //EmployeeConstructor { ename: 'nag' }

