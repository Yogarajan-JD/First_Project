//IF

let a = 10
if(a===10 && a<20){
    console.log("True")
}

//ELSE

let A = 10
let B = "10"
if(A===B){
    console.log("Both Datatype and Value are same")
}
else{
    console.log("Only values are same")
}



//ELSE IF

let num = 3
if(num ==1){
    console.log("Thr Number is 1")
}

else if(num==2){
    console.log("The number is 2")
}

else if(num==3){
    console.log("The Number is 3")
}

else{
    console.log("Not Defined")
}


//Switch

let z=3

switch(z){
    case 1:
        console.log("The number is 1")
        break
    case 2:
        console.log("The number is 2")
        break;
    case 3:
        console.log("The number is 3")
        break
    default:
        console.log("Not a number")
}