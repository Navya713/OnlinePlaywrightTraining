class Static1{
    company = "xyz"; //class property
    static empName = "navya"; //static class property

    //static method();
    static add(){
      let a = 5;
      let b = 5;
      let c = a + b;
      console.log(c);
    }
}
let s1 = new Static1();
console.log(s1.company);
console.log(Static1.empName); //static variable calling
Static1.add(); //static method calling 
console.log(Static1.add());
