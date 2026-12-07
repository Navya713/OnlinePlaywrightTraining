//type inference
let username = "Navya";
console.log(username); //Navya
let count = 0;
count = 1;
console.log(count); //1

let number = 1.5;
console.log(number); //1.5
console.log( 3 > 12); //false

const p = 3.14;
//p = 3 cannot reassign the value

//Type Annotation/
let roll: number = 1;
console.log(roll); // 1
roll = 2;
console.log(number); //2
roll = "navya"; // it will give output, but not the ideal form to use
console.log(roll); //navya

let n: string = "kp";
console.log(n); //kp

