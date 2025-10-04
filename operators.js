//Arithmetic 
function arithmetic(){
    let a = 10
    let b = 20

    console.log(a+b, a-b, a*b, a/b, a%b, a**b)
}
//arithmetic()

//Assignment Operators
function assignment(){
    let a=10
    let b=20
    let c = a+=b //a=a+b => 30= 10+20
    console.log(c)
    console.log(a-=b)  //=> 30=30-20

}

//assignment()

//Equality
function equal(){
    let a = 10
    let b="10"

    console.log(a==b)
    console.log(a===b)
}
equal()


//Cmparision

function comparision(){
    let a=10
    let b=5
    let c=10
    let d="10"

    console.log(a<b)
    console.log(a>b)
    console.log(a<=c)
    console.log(a>=b)
    console.log(a!=b)
    console.log(a!==d)

}

comparision()



// Logical Function
 
function logical()
{
    let a=true
    let b = false

    console.log(a&&b)
    console.log(10===10 && 10<15)
    console.log(10===10 || 10>15)
}

logical()


//Ternary

function ternary()
{
    let a=10<15 ? "Yes it's True" : "No it's incorrect"
    console.log(a)
}
ternary()