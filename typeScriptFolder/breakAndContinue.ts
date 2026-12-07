//break statement
for(let i = 1; i<5; i++){
    if(i== 3){
       console.log(i);
       break;
    }
    
}

//continue statement, it will skip the satisfied value and print other
for(let i = 1; i<5; i++){
    if(i == 3){
       console.log(i + "satisfied value");
       continue; 
    }
    console.log(i);
}