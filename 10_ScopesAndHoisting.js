
//Scope

//Global Scope
var a = 10;
function globalScopeExample() {
    console.log("Global Scope Example: " + a); // Output: 10
}
globalScopeExample();

//Local Scope
function localScopeExample() {
    var b = 20;
    console.log("Local Scope Example: " + b); // Output: 20
}
localScopeExample();

//Block Scope -> it is introduced in ES6 with let and const keywords. 
// Variables declared with var do not have block scope, but variables declared with let and const do.
if (true) {
    let c = 30;
    console.log("Block Scope Example: " + c); // Output: 30
}

//Hoisting
// Hoisting is a JavaScript mechanism where variables and function declarations are moved to the 
// top of their containing scope during the compilation phase. 
// This means that you can use variables and functions before they are declared in the code.

//Example of variable hoisting:
console.log(d); // Output: undefined
var d = 40;
console.log(d); // Output: 40   

//Example of function hoisting:
hoistedFunction(); 
function hoistedFunction() {
    console.log("This function is hoisted!"); // Output: This function is hoisted!
}

//Example with let and const (no hoisting):
// console.log(e); // ReferenceError: Cannot access 'e' before initialization (TDZ - Temporal Dead Zone)
let e = 50;
console.log(e); // Output: 50

console.log(f); // ReferenceError: Cannot access 'f' before initialization (TDZ - Temporal Dead Zone)
const f = 60;
console.log(f); // Output: 60


//Example of function expression hoisting:
// greetExpression(); // TypeError: greetExpression is not a function
var greetExpression = function() {  
    console.log("This is a function expression!"); // Output: This is a function expression!
};  

//Example of arrow function hoisting:
// greetArrow(); // TypeError: greetArrow is not a function
var greetArrow = () => {
    console.log("This is an arrow function!"); // Output: This is an arrow function!
};