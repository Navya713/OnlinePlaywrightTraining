//global variable
let company = "abc";
//variable is called inside method - limited scope of vari
function employee(){
    let username = "navya"; //local variable
    console.log(username); //navya
    console.log(company); // not get any o/p bcz not called method
}

//variable is called outside method - global scope of variable
console.log(company); //abc
// console.log(username);  -- we cannot use local variable globally, for that one we need to call associated with that variable
employee(); // navya abc

//Hoisting //
// console.log(navya);
// var navya = "username"; //undefined
// let/const navya = "username"; //reference error - cannot initialize after call

