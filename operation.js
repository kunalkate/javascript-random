// In JavaScript, operators perform operations on values (operands).

let val=3;
let negativeVal=-val;
let positiveVal=+val

console.log(negativeVal);
console.log("🚀 ~ positiveVal:", positiveVal)

let s1="Kunal";
let s2=" Kate";

let fullName=s1+s2;
console.log("🚀 ~ fullName:", fullName)
 //let start with complex operations
 
console.log("1. ********","1"+1);//11
console.log("1. ********","1"+"1")//11
console.log("1. ********",1+"1");//11

//Now how js handel the conversion let see

console.log("1. ********","1"+1+2);//112
console.log("1. ********","1"+"1"+3)//113
console.log("1. ********",1+"1",+4);//114
console.log("1. ********",1+1,"3");//23   operand=1,2,3 operator +
//Rule 
//1. If either operand becomes string → perform string concatenation
//Otherwise → convert both to number → perform numeric addition
// +"4" → 4
// +true → 1
// +false → 0
// +null → 0
// +undefined → NaN












