// Types of Operators in JavaScript:
// 1. Arithmetic Operators

// These operators are used to perform basic arithmetic calculations.

// + : Addition

// Example: 5 + 3 → 8

// - : Subtraction

// Example: 10 - 4 → 6

// * : Multiplication

// Example: 4 * 6 → 24

// / : Division

// Example: 12 / 3 → 4

// % : Modulus (remainder of division)

// Example: 5 % 2 → 1 (since 5 divided by 2 leaves a remainder of 1)

// ++ : Increment (adds 1 to a variable)

// Example: let a = 5; a++; → a = 6

// -- : Decrement (subtracts 1 from a variable)

// Example: let b = 10; b--; → b = 9

// 2. Assignment Operators

// Used to assign values to variables.

// = : Assignment

// Example: let a = 5; → Assigns 5 to a

// += : Addition Assignment (adds right operand to left operand)

// Example: a += 3; → a = a + 3

// -= : Subtraction Assignment (subtracts right operand from left operand)

// Example: a -= 2; → a = a - 2

// *= : Multiplication Assignment (multiplies right operand by left operand)

// Example: a *= 4; → a = a * 4

// /= : Division Assignment (divides left operand by right operand)

// Example: a /= 5; → a = a / 5

// %= : Modulus Assignment (sets left operand to the remainder of the division of left operand by right operand)

// Example: a %= 2; → a = a % 2

// 3. Comparison Operators

// Used to compare two values and return a boolean result (true or false).

// == : Equal to (compares values)

// Example: 5 == 5 → true

// === : Strict equal to (compares both value and type)

// Example: 5 === "5" → false (because one is a number and the other is a string)

// != : Not equal to (compares values)

// Example: 5 != 3 → true

// !== : Strict not equal to (compares both value and type)

// Example: 5 !== "5" → true

// > : Greater than

// Example: 7 > 3 → true

// < : Less than

// Example: 4 < 9 → true

// >= : Greater than or equal to

// Example: 6 >= 6 → true

// <= : Less than or equal to

// Example: 3 <= 5 → true

// 4. Logical Operators

// Used to perform logical operations, often with boolean values.

// && : Logical AND (returns true if both operands are true)

// Example: true && false → false

// || : Logical OR (returns true if at least one operand is true)

// Example: true || false → true

// ! : Logical NOT (reverses the boolean value)

// Example: !true → false

// 5. String Operators

// Used to manipulate strings.

// + : Concatenation (combines two strings)

// Example: "Hello " + "World" → "Hello World"

// += : Concatenate and assign

// Example: let str = "Hello"; str += " World"; → str = "Hello World"

// 6. Conditional (Ternary) Operator

// A shorthand way of writing an if-else statement.

// condition ? expression1 : expression2

// If the condition is true, expression1 is executed, otherwise expression2 is executed.

// Example: let age = 18; let canVote = (age >= 18) ? "Yes" : "No";

// Result: canVote = "Yes"

// 7. Type Operators

// Used to check or manipulate data types.

// typeof : Returns the data type of a variable

// Example: typeof 5 → "number"

// instanceof : Checks if an object is an instance of a particular class or constructor

// Example: let date = new Date(); date instanceof Date → true

// 8. Bitwise Operators

// Perform operations at the bit level.

// & : Bitwise AND

// | : Bitwise OR

// ^ : Bitwise XOR

// ~ : Bitwise NOT

// << : Left shift

// >> : Right shift

// >>> : Unsigned right shift

// 9. Nullish Coalescing Operator (??)

// Returns the right-hand operand if the left-hand operand is null or undefined.

// Example: let value = null ?? "default"; → value = "default

