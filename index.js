/* 
                Below are the exercises for Day 1
Topics: let & const variable declarations, checking datatypes with typeof,
        string, number, boolean, undefined & null datatypes,
        and console.log() practices. 
*/

//--------------------------------------- Variable Declarations using const(fixed values that should never change) ----------------------------------
console.log();
console.log();
console.log("const variable examples:");
console.log('-------------------------------------');
const GRAVITY = 9.81;
const DAYS_IN_WEEK = 7;
console.log("Earth's gravity is:", GRAVITY, "m/s²");
console.log("Number of days in a week:", DAYS_IN_WEEK);
console.log('-------------------------------------');
console.log();
console.log();

//V---------------------------------------- Variable Declarations using let (values that may change) --------------------------------------------
console.log("let variable examples:");
console.log('-------------------------------------')
// Number of books someone has can change
let numberOfBooks = 4;
console.log("Number of books I currently have:", numberOfBooks);
numberOfBooks = 5; // Bought more books
console.log("Updated number of books:", numberOfBooks);
console.log('-------------------------------------')

// Temperature changes throughout the day
let currentTemperature = 29; // in °C
console.log("Current temperature:", currentTemperature, "°C");
currentTemperature = 31; // Temperature increased
console.log("Updated temperature:", currentTemperature, "°C");
console.log('-------------------------------------')
console.log();
console.log();


//---------------------------------------------- String datatype examples ------------------------------------------------------------------------
console.log("String datatype examples:");
console.log('-------------------------------------')

// Declaring strings
let firstName = "Rahwa";
let lastName = "Gebremichael";

// Concatenation
let fullName = firstName + " " + lastName; // combining first and last name
console.log("Full Name (concatenation):", fullName);

// String manipulation
console.log("Uppercase:", fullName.toUpperCase());
console.log("Length of full name:", fullName.length);

console.log("Type of fullname:", typeof fullName);

console.log('-------------------------------------')
console.log();
console.log();

//----------------------------------------------- Number datatype examples -------------------------------------------------------------------
console.log("Number datatype examples:");
console.log('-------------------------------------')
let num1 = 7;
let num2 = 4;

console.log("num1 =", num1, ", num2 =", num2);

console.log("Addition: num1 + num2 =", num1 + num2);
console.log("Subtraction: num1 - num2 =", num1 - num2);
console.log("Multiplication: num1 * num2 =", num1 * num2);
console.log("Division: num1 / num2 =", num1 / num2);
console.log("Modulus: num1 % num2 =", num1 % num2);
console.log("Exponentiation: num1 ** num2 =", num1 ** num2); // num1 to the power of num2
console.log("Type of num1:", typeof num1);

console.log('-------------------------------------')
console.log();
console.log();


//------------------------------------------------- Boolean datatype examples --------------------------------------------------------------------
console.log("Boolean variable examples:");
console.log('-------------------------------------')
// Example 1: Checking if someone is a student
let isStudent = true;
console.log("Is the person a student?", isStudent);

// Example 2: Weather check
let isRaining = false;
console.log("Is it raining?", isRaining);
console.log("Type of isStudent:", typeof isStudent);
console.log('-------------------------------------')
console.log();
console.log();


//-------------------------------------------------- Undefined vs Null examples -----------------------------------------------------------------
console.log("Undefined vs Null examples:");
console.log('-------------------------------------')
// Undefined: a variable declared but not assigned a value
let undefinedVar;
console.log("Value of undefinedVar:", undefinedVar);
console.log("Type of undefinedVar:", typeof undefinedVar);

// Null: a variable explicitly set to have no value
let nullVar = null;
console.log("Value of emptyValue:", nullVar);
console.log("Type of emptyValue:", typeof nullVar); 

/* Difference between undefined and null:

1) undefined → variable was declared but forgot to assign a value
   null → variable is intentionally assigned no value

2) undefined → is both a value and a datatype
   null → is a value, but not a datatype (typeof null returns "object") */