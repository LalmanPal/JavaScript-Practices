//Arrays and Basic Operations
let fruits = ["apple", "banana", "orange"];
console.log(fruits); // Output: ["apple", "banana", "orange"]
console.log(fruits[0]); // Output: apple
console.log(fruits.length); // Output: 3

//Adding elements to an array
fruits.push("grape");
console.log(fruits); // Output: ["apple", "banana", "orange", "grape"] 

//Removing elements from an array
fruits.pop();
console.log(fruits); // Output: ["apple", "banana", "orange"]  

//Iterating over an array
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

//shift() method -> removes the first element from an array and returns that removed element. 
//                  This method changes the length of the array.
let removedElement = fruits.shift();
console.log(removedElement); // Output: "apple"
console.log(fruits); // Output: ["banana", "orange"]

//unshift() method -> adds one or more elements to the beginning of an array 
//                    and returns the new length of the array.
let newLength = fruits.unshift("kiwi");
console.log(newLength); // Output: 3
console.log(fruits); // Output: ["kiwi", "banana", "orange"]