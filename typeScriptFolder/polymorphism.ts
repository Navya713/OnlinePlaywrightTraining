class MethodOverload1{

    a():void;
    a(testData : number) : void;
    a(testData? : number){
        console.log("a method");
    }
}
let obj = new MethodOverload1();
obj.a();
obj.a(500);

class MethodOverRide1{
    open(){
        console.log("opening browser");
    }
}

class Chrome extends MethodOverRide1{
    open(){
         console.log("opening chrome");
    }
}
let abc = new Chrome();
abc.open();

