//day 2: Temporal Dead Zone (TDZ) 

//1. How does the TDZ relate to hoisting?
//Variables declared with let and const are hoisted, but they are not initialized with a default value like var (which is initialized to undefined). Because they remain uninitialized until their declaration line is hit during execution, they are in the TDZ, preventing early access.

// DAY 02: Temporal Dead Zone (TDZ) & Scope

// 1 TDZ with let
console.log(x); // ❌ ReferenceError: Cannot access 'x' before initialization
let x = 10;

// 2 TDZ with const
{
  console.log(y); // ❌ TDZ
  const y = 20;
}

// 3 var has no TDZ
console.log(a); // undefined
var a = 11;

// 4 Global Scope Example
var globalVariable = "Kunal Kate";

function globalFunction() {
  console.log(globalVariable);
}

globalFunction(); // Kunal Kate


//What happen when we call function before declaration 
 
// Dynamically typed which assign type at runtime
// Loosely typed
 console.log(sum(12,12)); //24

//Only function declarations can be called before their definition because they are fully hoisted. Function expressions and arrow functions are not

function sum(a ,b){

 return a+b;


}










