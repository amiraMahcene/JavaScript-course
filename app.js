/*
    JavaScript is the language of the web. It makes websites interactive. While it started in the browser, 
    it's now used everywhere, including servers (Node.js).
*/

/**************************************************
 * PART 1: INTRODUCTION
 **************************************************/

// JavaScript is a programming language used to make web pages interactive.
// Example: showing messages, changing colors, creating games, etc.

console.log("Hello, World!"); // The most basic JS program

/**************************************************
 * PART 2: VARIABLES & DATA TYPES
 **************************************************/

// Variables are containers for storing data
let Name = "Maissam";     // String (text)
let age = 25;           // Number
let isStudent = true;   // Boolean (true/false)
let score = null;       // Null (empty value)
let city;               // Undefined (no value yet)

console.log(Name, age, isStudent, score, city);

// Constants: values that cannot be changed
const country = "Algeria";
// country = "France"; // Error

/************************************
 * 
 ***************
 * PART 3: OPERATORS
 **************************************************/

let a = 10, b = 3;

// Arithmetic
console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33
console.log(a % b); // 1 (remainder)

// Comparison
console.log(a > b);  // true
console.log(a == 10); // true
console.log(a === "10"); // false (strict check)

// Logical
console.log(a > 5 && b > 5); // false
console.log(a > 5 || b > 5); // true
console.log(!(a > b));       // false

/**************************************************
 * PART 4: CONTROL STRUCTURES
 **************************************************/

// IF - ELSE
if (age >= 18) {
  console.log("You are an adult.");
} else {
  console.log("You are a minor.");
}

// SWITCH
let day = "Monday";
switch(day) {
  case "Monday":
     console.log("Start of the week");
      break;
  case "Friday": 
  console.log("Weekend is near");
   break;
  default: console.log("Just another day");
}

// LOOPS
for (let i = 1; i <= 5; i++) {
  console.log("For loop iteration:", i);
}

let j = 1;
while (j <= 3) {
  console.log("While loop:", j);
  j++;
}










/**************************************************
 * PART 5: FUNCTIONS
 **************************************************/

// Basic function
function greet(user) {
  return "Hello " + user;
}
console.log(greet("Amira"));

// Arrow function
const square = (n) => n * n;
console.log(square(5));

// Function with default parameter
function add(x, y = 0) {
  return x + y;
}
console.log(add(5)); // 5 + 0 = 5

/**************************************************
 * PART 6: ARRAYS
 **************************************************/

let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]); // apple

fruits.push("orange"); // add at end
fruits.pop();          // remove last
fruits.shift();        // remove first
fruits.unshift("kiwi");// add at start

fruits.forEach(fruit => console.log(fruit)); // loop

let upper = fruits.map(f => f.toUpperCase()); // transform
console.log(upper);

/**************************************************
 * PART 7: OBJECTS
 **************************************************/

let person = {
  name: "Amira",
  age: 25,
  isStudent: true,
  greet: function() {
    return "Hi, I'm " + this.name;
  }
};

console.log(person.name);
console.log(person.greet());

/**************************************************
 * PART 8: DOM MANIPULATION (for browser use)
 **************************************************/

// Example (to run in HTML <script>):
// <button id="btn">Click me</button>
// <p id="msg"></p>

// let button = document.getElementById("btn");
// let msg = document.getElementById("msg");

// button.addEventListener("click", () => {
//   msg.innerText = "Button clicked!";
//   msg.style.color = "red";
// });

/**************************************************
 * PART 9: ES6+ FEATURES
 **************************************************/

// Template literals
let lang = "JavaScript";
console.log(`I love ${lang}`);

// Destructuring
let [first, second] = ["HTML", "CSS"];
console.log(first, second);

// Spread operator
let nums = [1, 2, 3];
let moreNums = [...nums, 4, 5];
console.log(moreNums);

// Rest parameter
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1,2,3,4));

/**************************************************
 * PART 10: CLASSES & OOP
 **************************************************/

class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks!`);
  }
}

let dog = new Dog("Rex");
dog.speak(); // Rex barks!

/**************************************************
 * PART 11: ASYNCHRONOUS JS
 **************************************************/

// Callback
function fetchData(callback) {
  setTimeout(() => {
    callback("Data received!");
  }, 1000);
}
fetchData(msg => console.log(msg));

// Promise
let promise = new Promise((resolve, reject) => {
  let success = true;
  success ? resolve("Success!") : reject("Error!");
});

promise.then(res => console.log(res))
       .catch(err => console.log(err));

// Async/Await
async function getData() {
  let result = await promise;
  console.log("Awaited:", result);
}
getData();

/**************************************************
 * PART 12: MINI PROJECTS
 **************************************************/

// 1. Calculator (basic)
function calculator(x, y, op) {
  switch(op) {
    case "+": return x + y;
    case "-": return x - y;
    case "*": return x * y;
    case "/": return y !== 0 ? x / y : "Error: divide by zero";
    default: return "Invalid operator";
  }
}
console.log(calculator(10, 5, "+"));

// 2. To-Do List (console-based)
let todos = [];
function addTodo(task) { todos.push(task); }
function listTodos() { todos.forEach((t, i) => console.log(i+1, t)); }

addTodo("Learn JS");
addTodo("Build project");
listTodos();

// 3. Quiz App (simple)
let questions = [
  {q: "2 + 2 = ?", a: 4},
  {q: "5 * 3 = ?", a: 15}
];

questions.forEach((ques, i) => {
  console.log(`Q${i+1}: ${ques.q}`);
  // Imagine we got user input = answer
  let answer = ques.a; 
  console.log(answer === ques.a ? "Correct!" : "Wrong!");
});
