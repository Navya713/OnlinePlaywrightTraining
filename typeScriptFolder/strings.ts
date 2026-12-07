let fn: string = "navya";
let city : string = "ban";
console.log(fn);
console.log(city);

//string indexing
console.log(fn[0]); //n

//string lenght
console.log(fn.length);

//different string methods
let message : string = "hello Navya";
console.log(message.toUpperCase());
console.log(message.includes("hello")); //true
console.log(message.startsWith("hello")); //true
console.log(message.substring(0,5)); //hello
console.log(message.replace("hello", "hi")); //hello
console.log(message.indexOf("Navya")); //6
console.log(message.charAt(0)); //h

//trim()
let un : string = "  navya  i  i";
console.log(un);
console.log(un.trim()); //remove spaces only from the beginning or end
console.log(un.trimStart()); //remove space from beginning
console.log(un.trimEnd()); //remove space from end

//split function
let technology : string = "typescript, java, playwright, selenium";
let result = technology.split(",") //converts a string to array
console.log(result);
console.log(technology);

//string concatenation
let fullName = fn + " " + city;
console.log(fullName);

//modern approach
let a : string = "navya";
let b: number = 10;
console.log(`My name is ${a} and my age ${b}`) //backticks

