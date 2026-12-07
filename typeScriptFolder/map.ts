let browsers = new Map<any, any>();
browsers.set("browser1", "chrome");
browsers.set("browser2", "firefox");
browsers.set("browser3", "edge");
console.log(browsers);

let employee = new Map<any, any>();
employee.set("name", "navya");
employee.set("role", "automation Tester");
employee.set("exp", "6");
console.log(employee);

//get () return value of key
console.log(browsers.get("browser1")); //chrome
console.log(employee.get("name")); //navya

//has () checks whether key exists
console.log(browsers.has("browser1")); //true
console.log(employee.has("xyz")); //false

//size property -return number of 
console.log(employee.size);//3

//update existing value
employee.set("role","lead QA");
console.log(employee.get("role"));

//delete () remove a particular entry
employee.delete("name");
console.log(employee);

//another way to create a map
let food = new Map<string, string>([
    ["food1", "butter chicken"],
    ["food2", "pepper chicken"],
    ["food3", "masala chicken"],
])

console.log(food);

//loop through map using key and value
for(let[key, value]of food){
    console.log(key,value);
}

//loop through map using only key
for(let key of food){
    console.log(key);
}

//loop through map using only value

for(let value of food){
    console.log(value);
}


//for only values output we can use as below
for(let value of food.values()){
    console.log(value); 
}
//output: 
// butter chicken
//pepper chicken
//masala chicken

//forEach() loop with map
browsers.forEach((value,key) => {
console.log("key: " + key );
console.log("value:" + value);
}) 
//o/p key: browser1
// value:chrome
// key: browser2
// value:firefox
// key: browser3
// value:edge

//clear()
browsers.clear();
console.log(browsers.size); //0
console.log(browsers); //Map(0) {}




