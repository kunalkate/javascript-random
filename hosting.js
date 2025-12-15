// DAY 01 - Execution Context & Hoisting


/**✅ What interviewer checks

1.You know memory vs execution phase
2. You underst and hoisting
3. You can explain output

####  Hoisting is a JavaScript behavior where variable and function declarations are moved to the top of their scope during the memory creation phase of execution context.
Variables declared with var are hoisted and initialized as undefined, while functions are fully hoisted.
let and const are also hoisted but kept in the Temporal Dead Zone until initialization.
Execution Context is the environment in which JavaScript code is evaluated and executed.

Whenever JavaScript runs any code, it creates an execution context.

Think of it as a container that holds:

Variables

Functions

Scope information

this value
🔹 Types of Execution Context

JavaScript has 3 types:

1️⃣ Global Execution Context (GEC)
2️⃣ Function Execution Context (FEC)
3️⃣ Eval Execution Context 
**/

// Memory Creation Phase:
// a -> undefined
// greet -> function reference

console.log(a);      // undefined   in casw of var when id declare it allocate the memory to it heap memory
                     
greet();             // Hello from function

var a = 10;

console.log(a);//10

function greet() {
  console.log("Hello from function");
}
