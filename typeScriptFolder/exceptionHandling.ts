//try, catch, throw, throws, finally
//1st way 
try{
    throw new Error("something went wrong");
}catch(error){
    console.log("Exception hangled -1");
}

//2nd way - Handling airthmetic exception
function divide(a:number,b:number){
    if (b == 0){
        throw new Error("cannot divide by 0");
    }
    return a/b;
}
 try {
    let result = divide(10,0);
    console.log(result);
}catch(error){
  console.log("exception Handled -2");
}

//3rd way - try catch finally
try{
     throw new Error("something went wrong - try finally");
}  catch(error){
    console.log("exception handled-3");
}
finally{
     console.log("finally will execute always");
}

//4th way try finally block
try{
     throw new Error("something went wrong - try finally");
} finally{
     console.log("finally will execute always- exception not handled");
}