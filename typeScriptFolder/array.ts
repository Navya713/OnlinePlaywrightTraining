let a1= 1;
console.log(a1); //1
let a2= 2;
console.log(a2); //2
let a3= 3;
console.log(a3); //3
//1st method//
let x: number[] = [1,2,3];                        
let y: string[] = ["abc", "def"];


//2nd method
let a: Array<number> = [6,7,8];
let b: Array<string> = ["xyz", "qw"];

//length of string
console.log(a.length);

console.log(x[0]);
console.log(x[1]);

console.log(y[0], y[1]);

console.log(a[0], a[1]);
console.log(b[0], b[1]);

//define an array so any value can stored
let data: any[] = [1, "abc", true , 2.5, 'g'];
console.log(data[0], data[1], data[2]);
 data[0] = 10; //Reassigning value of index
 console.log(data[0]); //10


 //increase and decrese data size
 data.push(100);
 console.log(data[5]); //100
 data.pop() //remove last value
 console.log(data[2]); //true
 data.unshift("hello"); //add value at the beginning
 console.log(data);
 data.shift(); //remove value from beginning
 console.log(data);


 //includes and indexof
 let fruits : string[] = ["apple", "banana", "mango"];
 console.log(fruits.includes("mango")); //true
  console.log(fruits.indexOf("mango")); //2




