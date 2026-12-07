//for loop
let i = 0;
for(let i = 0; i < 5; i++){
console.log(i); //0 1 2 3 4
}

//Reverse loop
for ( let i = 10; i >= 0; i--){
    console.log(i); // 10 9 8 7 
}

//loop through array with index
let name : string[] = ["abc", "xyz", "lmn"];
for (let i=0; i<name.length; i++){
    console.log(name[i]); // abc xyz lmn
}

//while loop condition is checked before iteration
let count = 0; 
while(count < 5){
    console.log(count);
    count++; //0 1 2 3 4
}

//do-while loop, it will execute atleast once and check condition
let d = 1;
do{
    console.log(d);
    d++;
} while(d<5);
