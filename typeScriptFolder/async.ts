//promis
let promise = new Promise ((resolve) => {
   setTimeout(()=> {
    resolve("data received");
   },2000);
});
console.log(promise);

//async
async function getData() {     // here we are not gave any type, but still we are using return, ?
    return "Data received1";
}

console.log(getData());

//await 
function getData2(): Promise<string>{
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve("data received2");
        }, 2000);
    })
}

async function test(){
    console.log("STRAT");
    let result = await getData2();
    console.log(result);
    console.log("End");
}
test();