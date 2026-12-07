import {super1} from "./inheritance1"

class super2 extends super1{
b(){
        console.log("hello b method");
    }
}

let s2= new super2();
s2.a(); //inheritend from super1 class
s2.b();

