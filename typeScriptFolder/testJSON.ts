import data from "./testJSON.json";

console.log(data);
console.log(data.username); //admin
console.log(data.user.username); //admin2
console.log(data.user.password); //admin123
console.log(data.browsers[2]);

//using loop for array
for (let testBrowsers of data.browsers){
    console.log(testBrowsers);
}