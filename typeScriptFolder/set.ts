let input = new Set<any>();
input.add("navya");
input.add("nag");
input.add(30);
input.add(30); //it will not allow duplicate values, but wnnt get any errors

console.log(input); //Set(3) { 'navya', 'nag', 30 }

//another way to create a set
let browsers = new Set<any>(["chrome","Firefox", "Edge"]);
console.log(browsers);

//has() function 
console.log(browsers.has("chrome")); //true
console.log(browsers.has("saf")); //false

//delete() will remove the value
browsers.delete("Firefox");
console.log(browsers);

//size will returns the number of elements
console.log(browsers.size);

//for each loop using set
let browsers2 = new Set<any>(["chrome","Firefox", "Edge"]);
for (let browsers of browsers2){
    console.log(browsers); //chrome Firefox Edge
}

//clear ()
browsers2.clear();
console.log(browsers2); //Set(0) {}
console.log(browsers2.size); //0




