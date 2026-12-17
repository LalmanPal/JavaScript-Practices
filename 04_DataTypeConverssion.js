
// Type Conversion in JavaScript

let num = 42;
let str = String(num);
console.log(str); // Output: "42"
console.log(typeof str); // Output: "string"

let str2 = "123";
let num2 = Number(str2);
console.log(num2); // Output: 123
console.log(typeof num2); // Output: "number"

let bool = true;
let str3 = String(bool);
console.log(str3); // Output: "true"
let str4 = "false";
let bool2 = Boolean(str4);
console.log(bool2); // Output: true (non-empty string is truthy)    

let str5 = "123xyz";
let num3 = Number(str5);
console.log(num3); // Output: NaN (Not a Number)
console.log(typeof num3); // Output: "number"