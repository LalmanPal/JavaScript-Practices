// heap vs stack memory

//Heap memory is used for dynamic memory allocation, where variables are allocated and freed in an arbitrary order.
//Stack memory is used for static memory allocation, where variables are allocated and freed in a last-in-first-out (LIFO) order.

//Example of heap memory allocation:
let person = {
    name: "John",
    age: 30,
    isStudent: true
};
let person2 = person; // person2 points to the same object in heap memory
person2.name = "Jane";
console.log(person.name); // Output: "Jane"
console.log(person2.name); // Output: "Jane"

//Example of stack memory allocation:
let x = 10;
let y = x;
y = 20;
console.log(x); // Output: 10
console.log(y); // Output: 20