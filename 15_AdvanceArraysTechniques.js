

//flatMap
const numbers = [1, 2, 3];
const doubledAndFlat = numbers.flatMap((number) => [number * 2]);
console.log(doubledAndFlat); // Output: [2, 4, 6]

//flat
const nestedArrays = [[1, 2], [3, 4], [5, 6]];
const flatArray = nestedArrays.flat();
console.log(flatArray); // Output: [1, 2, 3, 4, 5, 6]

//fill
const filledArray = new Array(5).fill(0);
console.log(filledArray); // Output: [0, 0, 0, 0, 0]    

//copyWithin    
const array = [1, 2, 3, 4, 5];
array.copyWithin(0, 3);
console.log(array); // Output: [4, 5, 3, 4, 5]

//findIndex
const numbers = [1, 2, 3, 4, 5];
const index = numbers.findIndex((number) => number > 3);
console.log(index); // Output: 3

//includes
const fruits = ["apple", "banana", "orange"];
const hasBanana = fruits.includes("banana");
console.log(hasBanana); // Output: true

//reduceRight
const numbers = [1, 2, 3, 4, 5];
const sumRight = numbers.reduceRight((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sumRight); // Output: 15

//slice vs splice
const fruits = ["apple", "banana", "orange", "grape", "kiwi"];  
const slicedFruits = fruits.slice(1, 4); // Extracts elements from index 1 to 3
console.log(slicedFruits); // Output: ["banana", "orange", "grape"]

const fruitsToModify = ["apple", "banana", "orange", "grape", "kiwi"];
fruitsToModify.splice(1, 3); // Removes elements from index 1 to 3
console.log(fruitsToModify); // Output: ["apple", "kiwi"]


//spread operator
const fruits = ["apple", "banana", "orange"];
const moreFruits = ["grape", "kiwi"];
const combinedFruits = [...fruits, ...moreFruits];
console.log(combinedFruits); // Output: ["apple", "banana", "orange", "grape", "kiwi"]

//Destructuring  -> it allows you to unpack values from arrays or properties 
// from objects into distinct variables.
const person = {
    name: "John",
    age: 30
};
const { name, age } = person;
console.log(name); // Output: "John"
console.log(age); // Output: 30