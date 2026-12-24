//data types in JS

/* 

Primitive data types : fixed data types (immutable)
-Numbers
-Strings
-Boolean
-Undefined
-Null
-BigInt
-Symbol


*/

//Numbers
let x = 10;
console.log(typeof x); //'number'

//Strings
let y = "Name";
console.log(typeof y); //'string'

//Boolean
let a = true;
console.log(typeof a); //'boolean'

//Undefined
let b;
console.log(typeof b); //'undefined'

//Null
let c=null;
console.log(typeof c); //'object' (still counted as primitive)

//BigInt
let d = BigInt('123');
console.log(d); //123n
console.log(typeof d); //'bigint'

//Symbol
let e = Symbol("Hello!");
console.log(e); //Symbol(Hello!)
console.log(typeof e); //'symbol'

/* 

Non-primitive data types (also called reference types) : mutable, complex structures composed 
of multiple values or references

-Objects {arrays, functions}

*/

//object --> {key : value}
const person={
    name : "Max",
    age : 18,
};
console.log(person);
console.log(person['name']); //to print the name of the person ONLY
console.log(person.age); //another way to print age ONLY

//updating the values in the object
person["name"]="Sam";
person.age = person.age + 1

console.log(person.name); //Sam
console.log(person.age); //19