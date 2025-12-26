/* Arithmetic Operators practice */
// var a = 20;
// var b = 30;

// console.log(a + b);
// console.log(a - b);
// console.log(a % b);
// console.log(a * b);
// console.log(a / b);

// var a = 447;
// var b = 1100;

// console.log("Your % is"  + " "  + a / b * 100 );

//  var a = 20;
//  var b = 30;

// console.log(a * b - 100 );

/* assignment operator practice */

// var x = 20;
// x -= 5;
// console.log(x);

// var a = 20;
// a *= 5;
// console.log(a);

// var b = 20;
// b += 5;
// console.log(b);

// var c = 20;
// c /= 5;
// console.log(c);

// var c = 3;
// c **= 2;
// console.log(c);


/* Swapping values */ 

// Temporary Variable ka Use Karna

// var a = 20;
// var b = 30;

// var temp = a;
// a = b;
// b = temp;

// console.log(a);
// console.log(b);

// Temporary Variable Ke Bina (Arithmetic Operators ka Use)

// var a = 15;
// var b = 10;

// a = a+b
// b= a - b
// a = a - b


// console.log(a);
// console.log(b);

/* XOR Bitwise Operator Ka Use Karna */ 

// var a = 25;
// var b = 30;

// a = a ^ b;
// b = a ^ b;
// a = a ^ b;

// console.log(a);
// console.log(b);

/*Array Destructuring Ka Use (Modern JavaScript) */ 

// var a = 20;
// var b = 100;

// [a,b]=[b,a]

// console.log(a);
// console.log(b);

// var a = 20;
// var b = 10;

// var temp = a
// a = b 
// b = temp


// console.log(a);
// console.log(b);

// var  a = 20;
// var  b = 40;

// a = a + b 
// b = a - b
// a = a - b

// console.log(a);
// console.log(b);

//  var  a = 20;
//  var  b = 40;

//  a = a ^ b;
//  b = a ^ b;
//  a = a ^ b;

// console.log(a);
// console.log(b);

/*Comparison Operators*/

/* Equal to */

// var a = 10;
// var b = 20;

// console.log(a == b);


// var a = 10;
// var b = 10;

// console.log(a == b);

/*Strictly Equal to (===):*/

// var a = 10;
// var b = 10;

// console.log(a === b);

// var a = 10;
// var b = 20;

// console.log(a === b);

// var a = 10;
// var b = "20";

// console.log(a === b);

/* Not Equal to (!=):*/
// var a = 10;
// var b = 20;

// console.log(a != b);

// var a = 10;
// var b = 10;

// console.log(a != b);

/*Strictly Not Equal to (!==)*/

// var a = 10;
// var b = 10;

// console.log(a !== b);

// var a = 10;
// var b = 20;

// console.log(a !== b);

// var a = 10;
// var b = "20";

// console.log(a !== b);

/*5. Greater Than (>):*/

// var a = 20;
// var b = 10;

// console.log(a > b);

// var a = 10;
// var b = 30;

// console.log(a > b);

// /* less then*/ 

// var a = 10;
// var b = 30;

// console.log(a < b);

// var a = 40;
// var b = 30;

// console.log(a < b);

/*Greater Than or Equal to (>=):*/
// var a = 10;
// var b = 5;

// console.log(a >= b); 

// var a = 5;
// var b = 10;

// console.log(a >= b); 

/*Less Than or Equal to (<=):*/

// var a = 5;
// var b = 10;

// console.log(a <= b);


// var a = 10;
// var b = 5;

// console.log(a <= b);


/*1. Check if a number is positive or negative

Write a program to check if a given number is positive or negative.*/

// var num = 5;

// if(num > 0){
//     console.log(num + "is a positive");   
// }else if(num < 0){
//     console.log(num + "is a negative");   
// }else{
//     console.log(num + "zero");
// }

/*2. Compare two strings

Write a program to check if two strings are exactly the same (both value and case-sensitive).

// Example strings: 'hello' and 'Hello'*/

// var strg1 = "hello";
// var strg2 = "Hello";

// if (strg1.toLowerCase() === strg2.toUpperCase()){
//     console.log("The strings are exactly the same");    
// }else{
//  console.log("The strings are not the same");    
    
// }

// 3. Check if a number is even or odd

// Write a program that checks if a given number is even or odd.

// Given number
// var num = 25;  


// if (num % 2 === 0) {
//     console.log(num + " is even.");
// } else {
//     console.log(num + " is odd.");
// }

/*1. AND Operator (&&)*/

// var num1 = 30;
// var num2 = 20;

// if(num1 > 5 && num2 > 5){
//     console.log("both condition are true");  
// }else{
//     console.log("atleast one condition is false");
    
// }


// var num1 = 30;
// var num2 = 20;

// if(num1 > 5 && num2 > 20){
//     console.log("both condition are true");  
// }else{
//     console.log("atleast one condition is false");
    
// }

/*OR Operator (||)*/

// var num1 = 20;
// var num2 = 10;

// if(num1 > 40 || num2 > 9){
//     console.log("atleast one condition is true");   
// }else{
//     console.log("both condition is true");   
// }

/*NOT Operator (!)*/

// var isSunny = false;

// if (!isSunny) {
//     console.log("It's not sunny today.");
// } else {
//     console.log("It's sunny today.");
// }


// var age = 18;
// var hasLicense = true;

// if(age >= 18 && hasLicense){
//     console.log("you are eligible to drive");    
// }else{
//     console.log("you are not eligible to drive"); 
// }

/*string operators*/

// String Concatenation (+)

// var greeting = "Hello"
// var name = "Alice"

// var massage = greeting + " " + name
// console.log(massage);

/*+= operator:*/ 

// var greeting = "Hello";
// greeting += "Alice";

// console.log(greeting);


// Template Literals

// var name = "hamza"

// var greeting = `hello, ${name}`

// console.log(greeting);

/* String Methods*/ 

/*.length*/

// var greeting ="hello"

// console.log(greeting.length);


// .charAt(index)

// var greeting = "Hello"

// console.log(greeting.charAt(4));


// .indexOf(substring) 

// var greeting = "hello World"

// console.log(greeting.indexOf("World"));
// console.log(greeting.indexOf("world"));


/*slice(start, end)*/

// let str = "Hello World";
// console.log(str.slice(1, 5));


// replace(searchValue, newValue)

// let str = "Hello World";
// let newStr = str.replace("World", "Everyone");
// console.log(newStr); 

//.split(separator)
// let str = "apple,banana,orange";
// let fruits = str.split(",");
// console.log(fruits);  

/*.trim()*/
// let str = "   Hello World   ";
// console.log(str.trim());

/*.includes(substring)*/ 
// let str = "Hello World";
// console.log(str.includes("World"));  
// console.log(str.includes("world"));  

// Other Useful String Methods

// .repeat(n): String ko n baar repeat karta hai.

// let str = "Hello ";
// console.log(str.repeat(3));  // "Hello Hello Hello "


// .startsWith(prefix): Check karta hai ki string kis prefix se start hota hai.

// let str = "Hello World";
// console.log(str.startsWith("Hello"));  // true


// .endsWith(suffix): Check karta hai ki string kis suffix pe end hota hai.

// let str = "Hello World";
// console.log(str.endsWith("World"));  // true


// .search(regexp): Regular expressions ke saath string ko search karta hai aur match ka index return karta hai.

// let str = "Hello World";
// console.log(str.search("World"));  // 6


/*Conditional (Ternary) Operator*/

// condition ? valueIfTrue : valueIfFalse;

// 1: Simple Ternary Operator

// let age =prompt("enter your age")
// let canvote = (age >= 18) ? "you can vote" : "you can not vote";
// console.log(canvote);

// 2: Nested Ternary Operator

// let age = prompt("Enter your age")
// let category = (age >= 18) ? "your are adult" : (age >= 13) ? "your are teenager" : "your are child";
// console.log(category);

/*Using Ternary Operator for Function Return*/ 


// let num = prompt("Enter your num")
// function checkEvenOdd(num){
//     return(num % 2 === 0 ) ? "Even" : "odd" ;
// }
// console.log(checkEvenOdd(num));

/*Type operators*/

/*typeof Operator*/

// let greeting = "hello"
// console.log(typeof greeting);

// let a = 5
// console.log(typeof a);

/*2. instanceof Operator

instanceof operator se hum check karte hain ki koi object kisi specific class ya constructor ka instance 
hai ya nahi.*/

// var name = "hamza"
// console.log(name instanceof String);

// let obj = {name: "hamza"}
// console.log(obj instanceof Object);

// let arry = ["apple", "banana", "mango"]
// console.log(arry instanceof Object);


// 3. constructor Property

// Har JavaScript object ka apna ek constructor property hota hai jo batata hai ki us object ko kis constructor function ne banaya.

// let num = 42;
// console.log(num.constructor === Number);  // true

// let str = "Hello";
// console.log(str.constructor === String);  // true

// let arr = [1, 2, 3];
// console.log(arr.constructor === Array);   // true

// 4. new Operator

// new operator ka use hum kisi class ya constructor function se object banane ke liye karte hain.

// Example:
// let person = new Object();      // Object constructor se new object banaya
// let date = new Date();          // New Date object banaya
// let arr = new Array(5);   

// 5. valueOf() Method

// valueOf() method se hum object ka primitive value nikalte hain. Ye generally automatic call hota hai jab humein object ko primitive value (jaise number ya string) mein convert karna hota hai.

// Example:
// let num = new Number(10);
// console.log(num.valueOf());  // 10

// let str = new String("Hello");
// console.log(str.valueOf());  // "Hello"

/*6. Type Conversion (Casting)

JavaScript mein hum explicit type conversion kar sakte hain. Yani hum kisi value ko manually ek type se doosre type mein convert kar sakte hain.

To String:

let num = 42;
let str = String(num);  // "42"


To Number:

let str = "42";
let num = Number(str);  // 42


To Boolean:

let str = "";
let bool = Boolean(str);  // false (empty string is falsy)*/

/*undefined aur null

undefined: Jab variable declare hota hai lekin usko koi value assign nahi hoti, tab uska type undefined hota hai.

let x;
console.log(typeof x);  // "undefined"


null: Null ek special value hai jo kisi object ko represent karne ke liye use hoti hai, matlab value intentionally absent hai.

let y = null;
console.log(typeof y);  // "object" (ye ek bug hai JavaScript mein)

8. Equality Operators (== aur ===)

== (Loose Equality): Ye values ko compare karta hai, lekin type ko automatically convert kar leta hai agar zaroorat ho.

console.log(5 == "5");  // true (type coercion ho raha hai)


=== (Strict Equality): Ye value aur type dono ko compare karta hai bina type conversion ke.

console.log(5 === "5");  // false (no type coercion)*/

/*9. Object.is() Method

Object.is() ek method hai jo do values ko compare karta hai, aur NaN aur -0 ko special cases ke roop mein handle karta hai:

NaN === NaN false hota hai, lekin Object.is(NaN, NaN) true return karta hai.

-0 === +0 true hota hai, lekin Object.is(-0, +0) false return karta hai.

Example:
console.log(Object.is(NaN, NaN));    // true
console.log(Object.is(-0, +0));      // false*/

/*10. Array.isArray()

Ye method check karta hai ki value ek array hai ya nahi. typeof se array ka type "object" aata hai, isliye Array.isArray() reliable method hai.

Example:
let arr = [1, 2, 3];
console.log(Array.isArray(arr));  // true

let obj = { a: 1, b: 2 };
console.log(Array.isArray(obj));  // false*/


/*Summary of Common Type Operators:
Operator	Purpose
typeof	Value ka type return karta hai
instanceof	Object ko ek specific class ka instance check karta hai
new	Constructor se new object banata hai
constructor	Object ke constructor function ko return karta hai
valueOf()	Object ka primitive value return karta hai
==	Loose equality (type coercion ke saath)
===	Strict equality (without type coercion)
Object.is()	Special comparison for NaN and -0*/


/*Bitwise Operators

Bitwise operators JavaScript mein numbers ke binary representation (bits) ke saath kaam karte hain. 
Ye operators directly numbers ke bits ko manipulate karte hain, aur unhe binary form mein treat karte hain. 
Bitwise operations kaafi low-level operations hote hain, jo performance-sensitive applications mein use ho sakte hain.*/

// 1. AND (&)

// & operator two numbers ke corresponding bits ko AND karta hai. Dono bits agar 1 hon, toh result 1 hoga, otherwise 0.

// let a = 5;
// let b = 5;

// console.log(a & b);

// 2. OR (|)

// | operator two numbers ke corresponding bits ko OR karta hai. Agar kisi bhi bit mein 1 ho, toh result 1 hoga, otherwise 0.

// Example:
// let a = 5;  // binary: 0101
// let b = 3;  // binary: 0011
// console.log(a | b);  // binary: 0111, result: 7


// Explanation:

//   0101   (5 in binary)
// | 0011   (3 in binary)
// ---------
//   0111   (7 in binary)

// 3. XOR (^)

// ^ operator two numbers ke corresponding bits ko XOR karta hai. Agar bits alag hain (ek 0 aur ek 1), toh result 1 hoga. Agar dono bits same hain, toh result 0 hoga.

// Example:
// let a = 5;  // binary: 0101
// let b = 3;  // binary: 0011
// console.log(a ^ b);  // binary: 0110, result: 6


// Explanation:

//   0101   (5 in binary)
// ^ 0011   (3 in binary)
// ---------
//   0110   (6 in binary)

// 4. NOT (~)

// ~ operator bitwise NOT ko perform karta hai, jo har bit ko flip kar deta hai. Agar bit 1 hai toh woh 0 ho jaata hai, aur agar bit 0 hai toh woh 1 ho jaata hai. Iske saath ek two's complement mechanism bhi kaam karta hai, jo negative numbers ke liye thoda complex hota hai.

// Example:
// let a = 5;  // binary: 0101
// console.log(~a);  // binary: 1010, result: -6


// Explanation:

// 5 ka binary representation hai 0101.

// ~5 ka result 1010 hota hai, jo -6 ko represent karta hai (due to two's complement).

// 5. Left Shift (<<)

// << operator number ko left shift karta hai, jo basically number ko multiply karne jaisa hota hai (powers of 2 ke saath). Har left shift se number 2 se multiply hota hai.

// Example:
// let a = 5;  // binary: 0101
// console.log(a << 1);  // binary: 1010, result: 10


// Explanation:

// 5 ka binary representation hai 0101.

// 5 << 1 ka result 1010 hai, jo decimal mein 10 hota hai (5 * 2 = 10).

// 6. Right Shift (>>)

// >> operator number ko right shift karta hai, jo number ko divide karne jaisa hota hai (powers of 2 ke saath). Har right shift se number 2 se divide hota hai. Negative numbers mein, sign bit preserve hoti hai.

// Example:
// let a = 5;  // binary: 0101
// console.log(a >> 1);  // binary: 0010, result: 2


// Explanation:

// 5 ka binary representation hai 0101.

// 5 >> 1 ka result 0010 hai, jo decimal mein 2 hota hai (5 / 2 = 2).

// 7. Unsigned Right Shift (>>>)

// >>> operator bhi right shift karta hai, lekin sign bit ko ignore karte hue shift karta hai. Iska matlab hai ki negative numbers ke liye bhi sign bit ko 0 se replace kiya jaata hai.

// Example:
// let a = -5;  // binary: 11111111111111111111111111111011 (32-bit)
// console.log(a >>> 1);  // binary: 01111111111111111111111111111101, result: 2147483642


/*Nullish Coalescing Operator (??) ko Roman Hindi mein samjha deta hoon. 😎

Basic idea

?? ka use default value dene ke liye hota hai sirf jab variable null ya undefined ho.

let result = value ?? defaultValue;


Agar value null ya undefined nahi hai → value use hota hai

Agar value null ya undefined hai → defaultValue use hota hai

Example
let username = null;
let displayName = username ?? "Guest";

console.log(displayName);


Output:

Guest

|| se difference

|| operator har falsy value ko default bana deta hai, jaise:
0, "" (empty string), false, NaN

let score = 0;

console.log(score || 100);  // 100 ❌
console.log(score ?? 100);  // 0 ✅


||: 0, "", false ko bhi default value deta hai

??: sirf null aur undefined ko default value deta hai

Example with empty string
let message = "";
console.log(message ?? "Default"); // ""

Function ke sath use
function greet(name) {
  return name ?? "Anonymous";
}

console.log(greet(undefined)); // Anonymous
console.log(greet("Alex"));    // Alex
*/