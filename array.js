//Array

let fruit=["Apple","Orange","Banana","Grapes","Papaya"]
console.log(fruit)

console.log(fruit[1])

fruit.push("Kiwi")
console.log(fruit)

fruit.pop()
console.log(fruit)

fruit.shift()
console.log(fruit)

fruit.unshift("Strawberry")
console.log(fruit)

console.log(fruit.includes("papaya"))

let num=[1,2,3]
console.log(fruit.concat(num))
console.log(fruit)

console.log(fruit.slice(1,3))
console.log(fruit.slice(-3,-1))

console.log(fruit.splice(1,2,"Gova"))
console.log(fruit)

console.log(fruit.splice(1,0,"Banana"))
console.log(fruit)

fruit.sort()
console.log(fruit)

fruit.reverse()
console.log(fruit)
let veg = ["potato","beens"]
console.log(fruit.join())