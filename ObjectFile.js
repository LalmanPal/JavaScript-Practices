

const person={
    name:"John",
    age:30,
    isStudent:true
};

// Accessing object properties
console.log(person.name);
console.log(person.age);
console.log(person.isStudent);


// Adding new properties to the object
person.gender="male";
console.log(person.gender);

// Updating existing properties
person.age=31;
console.log(person.age);

// Deleting properties from the object
delete person.isStudent;
console.log(person.isStudent); // Output: undefined

// Checking if a property exists in the object
console.log("name" in person);  // Output: true
console.log("isStudent" in person);  // Output: false

// Iterating over object properties using for...in loop
for (let key in person) {
    console.log(key + ": " + person[key]);
}   

//Object destructuring
const { name, age } = person;
console.log(name);
console.log(age);

//Spread operator and merging objects
const additionalInfo = {
    country: "USA",
    city: "New York"
};
const mergedObject = { ...person, ...additionalInfo };
console.log(mergedObject);  

// Object methods
const personWithMethods = {
    name: "John",
    age: 30,
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
personWithMethods.greet(); // Output: Hello, my name is John


//Operation chaining with objects
const personWithChaining = {
    name: "John",
    age: 30
};
personWithChaining.greet = function() {
    console.log("Hello, my name is " + this.name);
};
personWithChaining.greet(); // Output: Hello, my name is John

//chaining (?.) operator
const personWithOptionalChaining = {
    name: "John",
    age: 30
};
console.log(personWithOptionalChaining?.name); // Output: John
console.log(personWithOptionalChaining?.address); // Output: undefined  

//nullish coalescing operator (??)
const personWithNullish = {
    name: "John", 
    age: 30,
    address: null
};
console.log(personWithNullish.name ?? "Name not found"); // Output: John
console.log(personWithNullish.address ?? "Address not found"); // Output: Address not found