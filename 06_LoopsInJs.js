//for loop 
for (let i = 0; i < 5; i++) {
    console.log("Iteration: " + i);
}

//while loop
let j = 0;
while (j < 5) {
    console.log("Iteration: " + j);
    j++;
}

//do while loop
let k = 0; 
do {
    console.log("Iteration: " + k);
    k++;
}while (k < 5);

//for...in loop
let person = {
    name: "John",
    age: 30,
    isStudent: true
};
for (let key in person) {
    console.log(key + ": " + person[key]);
}