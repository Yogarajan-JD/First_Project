//For Loop

for(let i=0;i<10;i++){
    console.log(i)
}


let x=0
for(let i=1;i<=10;i++){
    x=x+i
    console.log(x)
}


let arr=[10,20,30,40,50]

for(let x=0;x<arr.length;x++){
    console.log(arr[x])
}

let line=""

for(let x=0;x<arr.length;x++){
    line=line+arr[x]+" "
}

console.log(line)
console.log(line.typeof)

let add=0
for(x=0;x<arr.length;x++){
    add=add+arr[x]
}

console.log(add)

let str="Yoga"
console.log(str.length)
for(x=0;x<str.length;x++){
    console.log(str[x])
}

let ver=""
for(x=0;x<str.length;x++){
ver=ver+str[x]+" "
}
console.log(ver)


//While Loop

let num=1
while(num<=10){
    console.log(num)
    num++
}


//do while loop
let num=1
do{
    console.log(num)
    num++
}
 
while(num<=10)