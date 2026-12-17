// Function in JavaScript
function greet(name) {
    console.log("Hello, " + name + "!");
}

greet("Alice"); // Output: Hello, Alice!
greet("Bob");   // Output: Hello, Bob!

// Function with return value
function add(a, b) {
    return a + b;
}

let result = add(5, 3); // result = 8
console.log(result); // Output: 8

// Function Expression
let multiply = function(a, b) {
    return a * b;
};
console.log(multiply(4, 5)); // Output: 20

// Arrow Function
let divide = (a, b) => {
    return a / b;
};
console.log(divide(10, 2)); // Output: 5

// Function with default parameters
function greetWithDefault(name = "Guest") {
    console.log("Hello, " + name + "!");
}
greetWithDefault(); // Output: Hello, Guest!
greetWithDefault("Charlie"); // Output: Hello, Charlie!