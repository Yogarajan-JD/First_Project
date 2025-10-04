
console.log("Hello world")
console.log(200)

//LET : We can re-assign and we cant re-declare/Block scoped and hoisting not support
let fruit // let is variable declaration
let veg
let a=10, b=20

fruit="Apple"
veg="Tomato"
console.log(fruit)
console.log(veg)
console.log(a,b)

a=20 // Re-assign
console.log(a)
let fruit // we cant re-declare 
// const 

const abc="js"
console.log(abc)
abc="Java"
console.log(abc)

//var

var z= "orange"
console.log(z)
var z="apple"
console.log(z)
var z="papaya"

console.log(z)

//hoisting
console.log(win)
var win // support pre declration
//let win // not support pre declration
//const win // not support pre declration

//scope

{
    let red="rose"
    const yellow="Lemon"
    var green="Mango"

}

//console.log(red) //red is not defined
//console.log(yellow) // yellow is not defined
console.log(green)