class super1{
    constructor(){
        console.log("super1 constructor");
    }
}
class super2 extends super1{
    constructor(){
        super();
        console.log("super2 constructor");
    }
}
let s2 = new super2();