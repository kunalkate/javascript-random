//Literal Constructor singleton 
// where we make array from constructor it will be   singleton
//  object literal


const user={
    name:'Kunal',
    age:22,
    "fullName":"kunal kate",
    location:'nashik',
}
console.log("🚀 ~ user:", user)

console.log("🚀 ~ user:", user["name"])
console.log("🚀 ~ user:", user['fullName'])

//how to add symbol in js object


const mySymbol=Symbol("Key1");
const data={
    carName:'Safari',
    [mySymbol]:'test',
    CarType:'SUV',
    wheelType:'Basics'
}


data.CarType="TATA"
console.log("🚀 ~ data:", data)
// 🚀 ~ data: {
    //     carName: 'Safari',
    //     CarType: 'SUV',
    //     wheelType: 'Basics',
    //     [Symbol(Key1)]: 'test'
    //   }
    console.log("🚀 ~ data:", data[mySymbol])//test
Object.freeze(data);
data.CarType="mahindra"


console.log("🚀 ~ data:", data)



