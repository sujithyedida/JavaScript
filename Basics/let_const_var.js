
//var
var p=21;
var p=22; //can be re-declared and updated as well
console.log(p);

//let 
let x = 20;
x = 18; //can be updated but cannot be re-declared
console.log(x)

//const : cannot be updated and re-declared 
const a=23; //should be declared with a value else initializer missing error
console.log(a);

/* 

SCOPE : 
var - global
let - block
const - block

*/

//scope for let
{
    let a = 23;
    console.log(a); //OUTPUT : 23
}
{
    let a = 24;
    console.log(a); //OUTPUT : 24
}

//scope for const
{
    const a = 9;
    console.log(a); //OUPUT : 9
}
{
    const a = 10;
    console.log(a); //OUTPUT : 10
}