//if statement
let a = 5;
let b = 5;

if( a > b){
console.log("Hello");
}
console.log (" Condition not satisfied"); //it will give o/p


//if-else
    let age = 15;
   
if (age >= 18){
    console.log("Eligible");
}
else {
    console.log("Not Eligible");
}


//if-else-if
let score = 80;

if (score >= 90){
console.log("Distinction");
} else if  (score >= 80 && score < 90){
console.log("FirstClass");
} else if (score >= 70 && score < 80){
console.log("Grade c");
} else {
    console.log(" Grade D");
}

//Nested-if
let page = 25;
let pweight = 55; 

//outer if
if(page > 18){
    //inner if 
    if(pweight > 50){
        console.log("eligible");
    }
    else {
        console.log("not eligible");
     } 
} else {
        console.log ("Age not statisfied");
     }
    

//switch statement
let day = 3;
let dname ;

switch(day){
    case 1: 
    dname = "Monday";
    console.log(dname);
    break;

    case 2: 
    dname = "Tuesday";
    console.log(dname);
    break;

    case 3: 
    dname = "Wednesday";
    console.log(dname);
    break;

    case 4: 
    dname = "Thursday";
    console.log(dname);
    break;

    case 5: 
    dname = "Friday";
    console.log(dname);
    break;

    default:
        dname= "weekend"
        console.log(dname);
}
 