function Student (name,age,tamil,eng,maths){
    let total = tamil+eng+maths
    let avg = total/3
    console.log("Name : ", name.toUpperCase())
    console.log("Age : ", age)
    console.log("The Total mark is : ", total)
    console.log("The Average is : ", avg)
    
    if(avg>=91 && avg<=100){
        console.log("Result : Excellent")
    }

    else if(avg>=71 && avg<=90){
        console.log("Result : Very Good")
    }

    else if(avg>=56 && avg<=70){
        console.log("Result : Good")
    }

    else if(avg>=36 && avg<=55){
        console.log("Result : Average")
    }

    else if(avg<=35){
        console.log("Result : Fail")
    }

    else {
        console.log("Check with marks")
    }

}

Student("Yoga",26,35,35,35)




let str = "Madam"

lower = str.toLowerCase()

pal = lower.split("").reverse("").join("")

console.log(pal)

if(lower===pal){
    console.log(lower,"is palindrom")
}

else{
    console.log(lower,"is Not palindrom")
}


// Odd or Even

function oe(num){

    let sum = num%2
    //console.log(sum)
    if(sum==0){
      console.log(num,"is Even Number")
    }
      else{
        console.log(num,"is Odd number ")
      }
}
oe(23)