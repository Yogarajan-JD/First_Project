//String Methods
let a="Welcome to Chennai"
console.log(a.length)
console.log(a.toUpperCase())
console.log(a.toLowerCase())
console.log(a.charAt(4))
console.log(a.indexOf("o"))
console.log(a.lastIndexOf("o"))
console.log(a.includes("Chennai"))
console.log(a.slice(11,18))
console.log(a.replace("Chennai", "CBE"))

let b="  Hello World  "
console.log(b)
console.log(b.trim())
console.log(a.split(""))
console.log(a.startsWith("Welcome"))
console.log(a.endsWith("Chennai"))
console.log(a.endsWith(" to"))
let c="!"
console.log(a.concat(c))


let details = {
    item : "pen",
    cost : "50"
}
console.log("The cost of " + details.item + " is Rs. " + details.cost);

let output = `the cost of ${details.item} is Rs. ${details.cost}`
console.log(output);

let poem = `Roses are red,
Violets are blue,
JavaScript is fun,
And so are you!`;

console.log(poem);