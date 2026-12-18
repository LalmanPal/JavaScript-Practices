// Hoisting in JavaScript
console.log(x); // Output: undefined
var x = 5;
console.log(x); // Output: 5

// Function hoisting
greet(); // Output: Hello, World!
function greet() {
    console.log("Hello, World!");
}

// Variable hoisting with let and const
// console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;
console.log(y); // Output: 10   

// console.log(z); // ReferenceError: Cannot access 'z' before initialization
const z = 15;
console.log(z); // Output: 15

// Function hoisting with function expressions
// greetExpression(); // TypeError: greetExpression is not a function
var greetExpression = function() {
    console.log("Hello, Expression!");
};
greetExpression(); // Output: Hello, Expression!