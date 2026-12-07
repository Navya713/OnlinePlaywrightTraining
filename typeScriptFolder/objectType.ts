let a: {empname: string; age: number}= {
    empname: "abc", age: 30
}
console.log(a.empname, a.age);

let b: {empname: string, age?: number} = {
    empname: "xyz", age: 50
}
console.log(b.empname, b.age);

// let z: {emp:string; a : number}= {emp:"abc", a: 1}
// console.log(z.emp); //abc
// console.log(z.a); //1