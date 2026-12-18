

let greeting = "Hello, World!";
console.log(greeting); // Output: Hello, World!

let name1 = "Alice";
let name2 = 'Bob';
console.log(name1);
console.log(name2);
console.log(name1 + " and " + name2); // Output: Alice and Bob

let multiLineString = `This is a
multi-line
string.`;
console.log(multiLineString); // Output: This is a  
                                //         multi-line
                                //         string.

//template literals
let age = 25;
let message = `I am ${age} years old.`;
console.log(message); // Output: I am 25 years old. 

//Escape sequences
let escapeString = "This is a \"quoted\" string.";
console.log(escapeString); // Output: This is a "quoted" string.    

let backslashString = "This is a backslash: \\";
console.log(backslashString); // Output: This is a backslash: \

let newLineString = "This is the first line.\nThis is the second line.";
console.log(newLineString); // Output: This is the first line.
                             //         This is the second line.
//Dynamic string with template literals
let name = "Charlie";
let dynamicMessage = `Hello, ${name}! How are you?`;
console.log(dynamicMessage); // Output: Hello, Charlie! How are you?