//function declaration

function friut(){
    let a="Apple", b="Orange"
    console.log(a," and ", b, " is good for health")

}

friut()

function info(name, age){
    console.log("My name is ", name, "my age is ", age)

}
 
info("yoga", 25)
info("venu", 25)
info("murali", 25)


//expression function
let veg=function(a,b){
    console.log(a,b," are good for health")
}
veg("Onion", "Tomato")

//arrow function

let movie=(ticket,parking,snacks,petrol)=>{
    console.log("The total far is ", ticket+parking+snacks+petrol)

}

movie(200,50,100,100)

//IIFE - immediatly invoked function expression
(function(a){
    console.log("hello", a)
})("kitty")

console.log("hi this is yoga \nfrom VNR")
console.log(`hi this is yoga
from VNR`)