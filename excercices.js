/**************************************************
 * PART 1: Variables & Data Types
 **************************************************/

// 1. Full name
let firstName = "Amira";
let lastName = "Mahcene";
console.log("My full name is " + firstName + " " + lastName);

// 2. Current age
let birthYear = 2000;
let currentYear = 2025;
let age = currentYear - birthYear;
console.log("I am " + age + " years old.");

// 3. Minutes to hours and minutes
let minutes = 130;
let hours = Math.floor(minutes / 60);
let remainingMinutes = minutes % 60;
console.log(minutes + " minutes = " + hours + " hours " + remainingMinutes + " minutes");

// 4. Swap two variables
let x = 5;
let y = 10;
console.log("Before swap: x=" + x + ", y=" + y);
let temp = x;
x = y;
y = temp;
console.log("After swap: x=" + x + ", y=" + y);

// 5. Perimeter and area of rectangle
let width = 8;
let height = 5;
let perimeter = 2 * (width + height);
let area = width * height;
console.log("Perimeter = " + perimeter + ", Area = " + area);

/**************************************************
 * PART 2: Operators & Conditions
 **************************************************/

// 6. Check divisible by 5
let number = 25;
if (number % 5 === 0) {
  console.log(number + " is divisible by 5");
} else {
  console.log(number + " is not divisible by 5");
}

// 7. Password check
let password = "1234"; // imagine input from user
if (password === "1234") {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}

// 8. Greeting based on hour
let hour = 14; // 2 PM
if (hour >= 5 && hour <= 11) {
  console.log("Good morning");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon");
} else if (hour >= 18 && hour <= 22) {
  console.log("Good evening");
} else {
  console.log("Good night");
}

// 9. Leap year check
let year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(year + " is a leap year");
} else {
  console.log(year + " is not a leap year");
}

// 10. Basic calculator
let a = 10, b = 5, op = "*";
if (op === "+") {
  console.log(a + b);
} else if (op === "-") {
  console.log(a - b);
} else if (op === "*") {
  console.log(a * b);
} else if (op === "/") {
  if (b !== 0) console.log(a / b);
  else console.log("Error: divide by zero");
} else {
  console.log("Invalid operator");
}

/**************************************************
 * PART 3: Loops
 **************************************************/

// 11. Print 1 to 20 but skip multiples of 3
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) continue;
  console.log(i);
}

// 12. Multiplication table of a number n
let n = 7;
for (let i = 1; i <= 10; i++) {
  console.log(n + " × " + i + " = " + (n * i));
}

// 13. Squares of numbers 1–10
for (let i = 1; i <= 10; i++) {
  console.log(i + " squared = " + (i * i));
}

// 14. Sum of even numbers 1–n
let limit = 10;
let sumEven = 0;
for (let i = 1; i <= limit; i++) {
  if (i % 2 === 0) sumEven += i;
}
console.log("Sum of even numbers 1 to " + limit + " = " + sumEven);

// 15. Count number of digits
let num = 12345;
let digits = 0;
let tempNum = num;
while (tempNum > 0) {
  digits++;
  tempNum = Math.floor(tempNum / 10);
}
console.log(num + " has " + digits + " digits");

// 16. Triangle of stars
let rows = 5;
for (let i = 1; i <= rows; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}
