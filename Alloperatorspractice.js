// // Arithmetic Operator 

// let a = 10;
// let b = 20;

// console.log(a * b);
// console.log(a + b);
// console.log(a - b);
// console.log(a % b);
// console.log(a / b);

// // 2️⃣ Intermediate Level – Using with Variables   

// let x = 5;
// let y = 7

// x++ //6 
// y++ // 8

// z = (x * y) + (x - y);
//     //48 + -2
//     //46
// console.log(z);



//* assignment operator practice */

// var a = 10
// a -=5
// console.log(a);


/* Swapping values */ 

// var a = 10;
// var b = 20;
// var temp = a;
// var a = b
// var b = temp


// console.log(a);
// console.log(b);

// Temporary Variable Ke Bina (Arithmetic Operators ka Use)

// var a = 10;
// var b = 20;

// a = a + b
// b = a - b
// a = a - b

// console.log(a);
// console.log(b);

/* XOR Bitwise Operator Ka Use Karna */ 

//  var a = 10;
//  var b = 20;

//  a = a ^ b
//  b = a ^ b
//  a = a ^ b

// console.log(a);
// console.log(b);

/*Array Destructuring Ka Use (Modern JavaScript) */ 

// let a = 30;
// let b = 40;

// [a,b] = [b,a]

// console.log(a);
// console.log(b);

/*Comparison Operators*/

/* Equal to */

// var a = 10;
// var b = 10;

// console.log(a == b);

/*Strictly Equal to (===):*/


// var a = 10;
// var b = 10;

// console.log(a === b);


/* Not Equal to (!=):*/


// var a = 10;
// var b = 20;

// console.log(a != b);

/*Strictly Not Equal to (!==)*/

// var a = 10;
// var b = 20;

// console.log(a !== b);

/*5. Greater Than (>):*/

// var a = 10;
// var b = 5;

// console.log(a > b);


// /* less then*/ 

// var a = 5;
// var b = 5;

// console.log(a < b);

/*Greater Than or Equal to (>=):*/


// var a = 10;
// var b = 5;

// console.log(a >= b);

/*Less Than or Equal to (<=):*/


// var a = 5;
// var b = 5;

// console.log(a <= b);


/*1. AND Operator (&&)*/

// var num1 = 50;
// var num2 = 60;

// if(num1 > 5 && num2 > 10){
//     console.log("true");   
// }else{
//     console.log("false");
    
// }

/*OR Operator (||)*/

// var num1 = 50;
// var num2 = 60;

// if(num1 > 100 || num2 > 10){
//     console.log("true");   
// }else{
//     console.log("false");
    
// }

/*NOT Operator (!)*/

// let age = prompt("Enter your age")
 
// if(!age >= 18){
//     console.log("your are eligible to license");    
// }else{
//         console.log("your are not eligible to license");  
// }


/*string operators*/


// String Concatenation (+)

// var greeting = "hello";
// var name = "Ali"

// console.log(greeting + " " + name);

/*+= operator:*/ 

// var greeting = "hello"
// greeting +=  "ali"

// console.log(greeting);

// Template Literals

// var name = "Ali"
// console.log(`hello ${name}`);

/* String Methods*/ 

/*.length*/

// var greeting ="hello"

// console.log(greeting.length);


// .charAt(index)
// var greeting ="hello"

// console.log(greeting.charAt(4));

// .indexOf(substring) 

// var greeting = "hello world"

// console.log(greeting.indexOf("World"));
// console.log(greeting.indexOf("world"));


/*slice(start, end)*/

// let str = "Hello World";
// console.log(str.slice(1, 5));

// let text = "Hello World";

// console.log(text.slice(0, 5));  
// console.log(text.slice(6, 11)); 
// console.log(text.slice(6));     


// replace(searchValue, newValue)

// var greeting = "hello world"

// var newValue = greeting.replace("world", "Everyone")


// console.log(newValue);

//.split(separator)

// let str = "apple,banana,mango"
// var fruits =str.split(",")
// console.log(fruits);
