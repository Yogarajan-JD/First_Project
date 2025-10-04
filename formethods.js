//for in

let obj={
    name:"JavaScript",
    DOb:1995
}

for(let print in obj){
    // console.log(print)
    // console.log(obj)
    console.log(obj[print])
}


// For of

let arr=[10,20,30,40]

for(let print of arr){
    console.log(print)
}

//for Each

arr.forEach((Cv,iv,val)=>{
    console.log(Cv,iv)
})


//MRF - Map - Reduce - Filter

//map

let num=[1,2,3,4,5,6,7,8,9]
console.log(num)
let sum = num.map((el)=>el+5)
console.log(sum)

//Filter
let num=[1,2,3,4,5,6,7,8,9]
let great=num.filter((el)=>el>5)
console.log(great)


//reduce
let num=[1,2,3,4,5,6,7,8,9]
let red=num.reduce((acc,Cv)=>acc+Cv,10)
console.log(red)