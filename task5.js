//Print all element of an array[country name any 5]
let country = ["India","China","Japan","USA","UK"]
for(let i=0;i<country.length;i++){
    console.log(country[i])
}




//Reverse String
let str="Yoga"

for(i=str.length;i>=0;i--){
console.log(str.charAt(i))
}

let lan=""
for(let i=str.length-1;i>=0;i--)
{
    lan = lan+str[i]+" "
}
console.log(lan)





//Multiplication Table[5]

let num = 5
for(let i=1;i<=10;i++){
    console.log(i,"x",num,"=",i*num)
}