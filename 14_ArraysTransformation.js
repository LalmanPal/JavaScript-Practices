

//foreach
const numbers = [1, 2, 3, 4, 5];
numbers.forEach((index, number) => {
    console.log(`Index: ${index}, Number: ${number}`);
});

//map
const doubledNumbers = numbers.map((number) => number * 2);
console.log(doubledNumbers); // Output: [2, 4, 6, 8, 10]    

//filter
const evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]

//reduce
const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); // Output: 15 

//find
const foundNumber = numbers.find((number) => number > 3);
console.log(foundNumber); // Output: 4

//some
const hasEvenNumber = numbers.some((number) => number % 2 === 0);
console.log(hasEvenNumber); // Output: true     

//every
const allPositive = numbers.every((number) => number > 0);
console.log(allPositive); // Output: true   

//sort
const sortedNumbers = numbers.sort((a, b) => b - a);
console.log(sortedNumbers); // Output: [5, 4, 3, 2, 1]

//reverse
const reversedNumbers = numbers.reverse();
console.log(reversedNumbers); // Output: [5, 4, 3, 2, 1]

//concat
const moreNumbers = [6, 7, 8];
const combinedNumbers = numbers.concat(moreNumbers);
console.log(combinedNumbers); // Output: [5, 4, 3, 2, 1, 6, 7, 8]

//object.entries
const person = {
    name: "John",
    age: 30
};
const personEntries = Object.entries(person);
console.log(personEntries); // Output: [["name", "John"], ["age", 30]]  

//object.keys
const personKeys = Object.keys(person);
console.log(personKeys); // Output: ["name", "age"]

//object.values
const personValues = Object.values(person);
console.log(personValues); // Output: ["John", 30]

