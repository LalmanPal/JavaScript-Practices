// Controle statements are used to control the flow of execution in a program. 
// They allow you to make decisions, repeat actions, and handle different scenarios based on conditions.

// Example of if-else statement:
let age = 18;  
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}

// Example of switch statement:
let day = 3; 
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Invalid day");
}   

// Example of ternary operator:
let isStudent = true; 
let message = isStudent ? "You are a student." : "You are not a student.";
console.log(message);