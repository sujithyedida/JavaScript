//operators

/* 

Arithmetics operators :
Add
Subtract
Multiply
Divide

Modulus
Exponent
Increment 
Decrement

*/

let a = 3;
let b = 2;

console.log("Add : ",a+b);
console.log("Subtract : ",a-b);
console.log("Multiply : ",a*b);
console.log("Divide : ",a/b);

console.log("Modulus : ",a%b); //remainder
console.log("Exponent : ",a**b);

//NOTE : JS does not have any floor operator like python, rather math.floor() is used

//Unary operators 

console.log(a++); //post increment
console.log(++a); //pre increment

console.log(--b); //pre decrement
console.log(b--);; //post decrement

/* 

Assignment Operators : to assign values 
= (equal) [left <--- right],
+=,
-=,
*=,
/=,
%=, **=

*/

let c = a; 

console.log(c); //Equals to operator 
console.log(a**=2); //a = a**2
console.log(a+=1); // a = a + 1

/* 

Comparision Operators : 
==,
!=,
=== , [Equal to and type]
!==, [Not equal to and type],
>,<,
>=,<=

*/

let x = 2;
let y = 3;
console.log(a==b); //false
console.log(a!=b); //true

let p = 5;
let q = "5";

console.log(p==q); //true (value inside the containers are equal)
console.log(p===q); //false (value is equal but the data type is not equal)

console.log(p!=q); //false
console.log(p!==q); //true

console.log(x<y); //true
console.log(x>y); //false

console.log(x>=y); //false
console.log(x<=y); //true

/* 

Logic Operators:
&& (AND),
|| (OR),
! (NOT)

*/

console.log(3>2 && 4<6); //true
console.log(3>2 || 4>6); //true

let h = true;
console.log(!h); //false

