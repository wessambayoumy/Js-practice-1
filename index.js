//PART 1

///////////////////1/////////////////////

function stringConversion({ x } = {}) {
  let y = Number(x) + 7;
  console.log(y);
}
// stringConversion({ x: "5" });

///////////////// 2 /////////////////////

function isFalse({ x } = {}) {
  x ? "" : console.log("invalid");
}
// isFalse({ x: 0 });

///////////////// 3 /////////////////////

function printOdd() {
  for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
      continue;
    } else {
      console.log(i);
    }
  }
}
// printOdd();

///////////////// 4 /////////////////////

function filterOddNumbers({ arr = [] } = {}) {
  let result = arr.filter((num) => num % 2 == 0);
  console.log(result);
}
// filterOddNumbers({arr: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]});

///////////////// 5 /////////////////////

function mergeArrays({ arr1 = [], arr2 = [] } = {}) {
  let mergedArray = [...arr1, ...arr2];
  console.log(mergedArray);
}
// mergeArrays({arr1: [1, 2, 3], arr2: [4, 5, 6]});

//////////////// 6 /////////////////////

function dayOfWeek({ day } = {}) {
  switch (day) {
    case 1:
      console.log("Sunday");
      break;
    case 2:
      console.log("Monday");
      break;
    case 3:
      console.log("Tuesday");
      break;
    case 4:
      console.log("Wednesday");
      break;
    case 5:
      console.log("Thursday");
      break;
    case 6:
      console.log("Friday");
      break;
    case 7:
      console.log("Saturday");
      break;

    default:
      console.log("Invalid day");
      break;
  }
}
// dayOfWeek({day: 3});

//////////////// 7 /////////////////////

function strLength() {
  let arr = ["a", "ab", "abc"];
  console.log(arr.map((str) => str.length));
}
// strLength();

//////////////// 8 /////////////////////

function divisibleBy3And5({ x } = {}) {
  if (x % 3 == 0 && x % 5 == 0) {
    console.log("Divisible by both 3 and 5");
  } else if (x % 3 == 0) {
    console.log("Divisible by only 3");
  } else if (x % 5 == 0) {
    console.log("Divisible by only 5");
  } else {
    console.log("Not divisible by 3 or 5");
  }
}

// divisibleBy3And5({x:150});

///////////////// 9 /////////////////////

let square = (x) => x ** 2;

// console.log(square(5));

///////////////// 10 /////////////////////

function objectToString({ name, age } = {}) {
  return `My name is ${name}, I am ${age} years old`;
}
//const person = { name: "Ahmed", age: 25 };
//console.log(objectToString( person ));

///////////////// 11 /////////////////////

let sum = (...num) => num.reduce((total, n) => total + n, 0);

// console.log(sum( 5, 10, 15));

//////////////// 12 /////////////////////

function promise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(" Success");
    }, 3000);
  });
}
// promise().then((message) => console.log(message));

////////////////// 13 /////////////////////

function maxInArray({ arr = [1, 2, 3, 10] } = {}) {
  console.log(Math.max(...arr));
}
// maxInArray();

////////////////// 14 /////////////////////

let objectKeyToArray = ({ obj = { name: 1, age: 2 } } = {}) => Object.keys(obj);

//console.log(objectKeyToArray());

////////////////// 15 /////////////////////

function splitSentence({ str = "Hello World" } = {}) {
  console.log(str.split(" "));
}
// splitSentence();

//PART 2

////////////////// 1 /////////////////////

// For each vs For of

//For each : callback function for each element in an array that doesn't await, async,break, or continue.
//For of : loop through iterable objects

function forEachVsForOf() {
  let arr = [10, 20, 30, 40, 50];
  console.log("Using forEach:");
  arr.forEach((num) => console.log(num));
  console.log("Using for...of:");
  for (let num of arr) {
    console.log(num);
  }
}
// forEachVsForOf();

////////////////// 2 /////////////////////

// Hoisting and Temporal Dead Zone

// Hoisting is  moving declarations to the top of the current scope.

// Temporal Dead Zone (TDZ) is the time between entering a scope and when a variable is declared and cannot be accessed 'b' before initialization.

function hoistingAndTDZ() {
  console.log(a); // undefined due to hoisting
  console.log(b); // ReferenceError due to TDZ
  var a = 10;
  let b = 20;
}
// hoistingAndTDZ();

////////////////// 3 /////////////////////

// === vs ==

// === checks for  value and type
// == checks for value only

////////////////// 4 /////////////////////

//Try Catch : Sends runtime errors to catch block instead of crashing the program.

// importance in asynchronous code: Manages errors in async operations, preventing unhandled rejections and allowing better error handling.

////////////////// 5 /////////////////////

//  type conversion vs coercion
// Type conversion is the manual conversion of data from one type to another using Number(), String(),... .
// Type coercion is conversion done by JavaScript automatically during operations involving different data types.Ex: "5" == 5; is true as "5" is coerced to number 5.

