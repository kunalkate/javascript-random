//An object is a collection of key–value pairs used to store related data and functionality.
//Object literal property values can be of any data type, including array, function, and nested object.

//1 way to define object in js
//Object literal syntax:



const fullName={
firstName:'Kunal',
lastName:'kate'
};
console.log(fullName);
console.log(`My name is ${fullName.firstName} ${fullName.lastName}`);


//2 way to define object
//Object constructor: which create empty object

const obj=new Object();

console.log(obj);//{}
obj.name='Yash';
obj.lastName='Patil';
console.log(obj);


// this create the object the value to null 
var object = Object.create(null);

console.log("🚀 ~ object:",object.__proto__===null);

console.log("🚀 ~ object:", object);

const data={

    modalName:{
        Cname:'Kunal',
        EName:'Kate'
    },
    CarFeature:{
        CarNo:12333
    }
}

const vehicle = {
    wheels: "4",
    fuelType: "Gasoline",
    color: "Green",
  };
console.log("🚀 ~ data:", data.CarFeature)




//var combineObject = Object.create(data,vehicle);
//console.log("🚀 ~ combineObject:", combineObject)

let vehicle1 = {
    
    wheels: "4",
    fuelType: "Gasoline",
    color: "Green",
  };
  let carProps = {
    type: {
      value: "Volkswagen",
    },
    model: {
      value: "Golf",
    },
  };
  
  var car = Object.create(vehicle1, carProps);
  console.log('74',car);


// 
display();
var display=function(){
console.log("🚀 ~ display ~ var:")
};

function display(){
    console.log(" JS");

};
display();

//The Object() is a built-in constructor function so "new" keyword is not required for creating plain objects. The above code snippet can be re-written as:


const object=Object();




