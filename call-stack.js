// How js is execute line by line top to bottom


function one(){
    console.log("1");
}

function two(){

    one();
    console.log("2");

}
two();//1 2


"use strict"; // which treat all js code as new version