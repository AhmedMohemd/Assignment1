// Assignment (1)
// ================================
// Q 1:
// ----------
// let number = "123";
// console.log(Number(number) + 7);
// ================================
// Q 2:
// ----------
// let number = 0;
// if (!number) {
//   console.log("Invalid");
// } else {
//   console.log("Valid");
// }
// ================================
// Q 3:
// ----------
// for (i = 1; i <= 10; i+=2) {
//   console.log(i);
// }
// --------------------------------
// for (i = 1; i <= 10; i += 2) {
//   if (i % 2 == 0) {
//     continue;
//   }
//   console.log(i);
// }
// ================================
// Q 4:
// ----------
// let numbers = [1, 2, 3, 4, 5];
// let evenNumbers = numbers.filter((num) => { return num % 2 === 0; });
// console.log(evenNumbers);
// ================================
// Q 5:
// ----------
// let arr1 = [1, 2, 3,4,5];
// let arr2 = [6 , ];
// let mergedArray = [...arr1, ...arr2];
// console.log(mergedArray);
// ================================
// Q 6:
// ----------
// let day = 2;
// switch (day) {
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Tuesday");
//         break;
//     case 5:
//         console.log("Thursday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;
//     default:
//         console.log("Invalid Day");
//         break;
// }
// ================================
// Q 7:
// ----------
// let letter = ["a", "ab", "abc"];
// let res = letter.map((l) => {
//   return l.length;
// });
// console.log(res);
// ================================
// Q 8:
// ----------
// let number = 15;
// function isDivisible(number) {
//   if (number % 3 === 0 && number % 5 === 0) {
//     return "Divisible by both";
//   } else {
//     return "Not Divisible by both";
//   }
// }
// console.log(isDivisible(number));
// ================================
// Q 9:
// ----------
// let number = 5
// const square = () => {
//   return number * number;
// }
// console.log(square());
// ================================
// Q 10:
// ----------
// const person = { firstName: "Ahmed", lastName: "Mohamed", age: 20 };
// ----------
// const { firstName, lastName, age } = person;
// console.log(`${firstName} ${lastName} is ${age} years old.`);
// ----------
// console.log(`${person.firstName} ${person.lastName} is ${person.age} years old.`);
// ================================
// Q 11:
// ----------
// function sum(...numbers) {
//   return numbers.reduce((total, number) => total + number, 0);
// }
// console.log(sum(1, 2, 3, 4, 5));
// ================================
// Q 12:
// ----------
// function massage() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Success");
//         }, 3000)
//     });
// }
// massage().then((res) => {
//     console.log(res);
// });
// ================================
// Q 13:
// ----------
// function maxNumber(...numbers) {
//   return Math.max(...numbers);
// }
// console.log(maxNumber(1, 3, 7, 2, 5));
// ================================
// Q 14:
// ----------
// const person = { name: "Ahmeed", age: 20 };
// function objectKeys(person) {
//   return Object.keys(person);
// }
// console.log(objectKeys(person));
// ================================
// Q 15:
// ----------
// function splitMassage(massage) {
//   return massage.split(" ");
// }
// console.log(splitMassage("The quick brown fox"));
// ================================
//B. Part 2:
//  Q 1:
// ----------
/*
1 forEach:
 Designed for arrays, requires a callback function, and you cannot use break or continue inside it.
When to use it: Use forEach when you want to iterate over all elements of the array without needing to stop or exit the loop.
------------------------------- 
2 for of:
Works on any iterable object (like arrays, strings, Maps, Sets), doesn’t require a callback, and allows using break and continue.
When to use it: Use for...of when you want control over the loop or need to work with any iterable.
*/
// ================================
/*
Q 2:
----------
Hoisting means the code kinda organizes itself before running, so variable and function declarations get “pulled up” to the top of their scope.
Function declarations: They get fully hoisted, so you can use them even before you write them.
Variables with var: Only the declaration goes up, the value stays in place.
Variables with let and const: They get hoisted too, but you can’t touch them before their line (this is called the TDZ – Temporal Dead Zone)
-------------------------------
TDZ is the time period between hoisting a variable and assigning its value when using let or const.
During this period, any attempt to access the variable will cause an error.
example:-------------------------------
functional example:
----------
massage();
function massage() {
  console.log("Ahmed");
}
=>Here, we called the function before defining it, and it worked because of hoisting.
-------------------------------
variable example:
----------
console.log(Ahmed);
var Ahmed = "Ahmed Moahmed";
=>The variable a Ahmed hoisted, but its value wasn’t, so the value is undefined.
*/
// ================================
// Q 3:
// ----------
/*Equality(==): compares only the values, but 
Strict Equality (===): compares both the value and the type*/
// ================================
// Q 4:
// ----------
/*try-catch: 
lets you handle errors while your code is running.
try: contains the code that might throw an error.
catch: handles the error instead of letting the program crash.
In async operations, it’s important because it prevents the program from crashing and allows handling errors in promises.
*/
// ================================
// Q 5:
// ----------
/*
Type Conversion: manually converting a type explicitly.
-------------
Example: let string = "123";
let number = Number(string); 
console.log(number + 7);
====================================
Type Coercion: conversion happens automatically by JavaScript.
-------------
Example: 
console.log("5" - 2);
console.log("5" + 2);
*/