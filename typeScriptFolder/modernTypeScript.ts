//Destructuring
let employee = {
    name : "navya",
    role : "automation tester",
    city : "Bangalore"
};
console.log(employee.name);

//object destructring normally uses property names
let {name, role, city} = employee;
console.log(name);
console.log(role);

//Array destructuring works by position
let browsers = ["chrome", "firefox", "edge"];
let [browser1, browser2, browser3] = browsers
console.log(browsers);
console.log(browser1);
console.log(browser2); 

// test("login test", async ({page}))


//spread operator
let browsersB = ["chrome", "firefox", "edge"];
let allBrowsers = [...browsersB, "next", "safari"]; //spread operator
console.log(browsersB);
console.log(allBrowsers);

//2nd way
let group1 = ["apple","banana"];
let group2 = ["mango", "water"];

let allFruits = [...group1, ...group2];
console.log(allFruits);

//3rrd way -spread with objects
let user = {
    username : "admin",
    password : "admin123"
};

let updatedUser = {
    ...user, 
    browser : "chrome"
}
console.log(updatedUser);

//optional chaining ?
let employee2 = {
    name : "navya",
    address : {
        city : "bangalore"
    }
}
console.log(employee2.address.city);
console.log(employee2?.address?.city); //optional chaining

//nullish coalescing (??)
let browserName : string | undefined;
console.log(browserName);
let selectedBrowser = browserName ?? "chrome"; //nullish
console.log(selectedBrowser);




