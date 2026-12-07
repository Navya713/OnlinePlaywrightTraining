//1st way with no parameter
function aMethod() : void {
console.log("hello aMethod");
}
aMethod(); 

//2nd method with passing parameter with void
function bMethod(name: string) : void {
console.log("hello" + name);
}
bMethod("hello bmethod for navya"); 
bMethod(1); //but not correct way

//3rd method any paramenter with void return type
function cMethod(param: any) : void {
console.log("hello" + param);
}
cMethod("hello cmethod for navyakp"); 

//4th method string param with string 
function dMethod(name: string) : string {
console.log(name);
return name;
}
dMethod("hello dmethod for navyakp"); 

// another 4th method
function ddMethod(roll: number) : string {
console.log(roll);
return "nag";
}
ddMethod(10); 

//calling function using reference variable a, b d variable storing the return value to those fucntion
let a = aMethod();

let b = bMethod("chicken");
let d = dMethod("Benak");
console.log(a); //undefined bcz no return type
console.log(b); //undefined bcz no return type
console.log(d); //Benak because string return type

//function expression - func stored in variable
//1st way - with unnamed function expression
let add = function (a:number, b:number) : number{
    return a + b;
}
console.log(add(3,4)); //7

//2nd way named func expression
let subtract = function sub(a:number, b:number) : number{
    return a - b;
}
console.log(subtract(10,5)); //5
// sub() // not possible bcz sub() already stored in variable

//Arrow function :(param) => expression
let multiply = (a: number, b:number): number => {
    return a * b;
}
console.log(multiply(5,5));

//shorter syntax
let addition = (a: number, b:number) =>  a * b;
console.log(addition(10,10));

//single param
let sub = (a: number): number => a - a ;
console.log(sub(20));

//no param
let getTime = () : string => new Date().toLocaleTimeString();
console.log(getTime()); //current time will get as output

//with Array methods
const number : number[] = [0,1,2,3];
const events = number.filter(n => n % 2 == 0);
console.log(events);
const doubled = number.map(n => n*2);
console.log(doubled);
