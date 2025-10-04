//banana
let a = "banana";
let add=0;
for(let i=0;i<=a.length;i++){
    if("a"==a.charAt(i)){
        add++ }}
console.log(add);



//Reverce String
function revercestring(){
    let a = "Yogarajan"
    // let rev = a.split("").reverse().join("")
    // console.log(rev)
    let rev=" "
    for(let i=a.length-1;i>=0;i--){
        rev += a[i]   
    }
   console.log(rev)
}
revercestring()

//vowels

function vowels(){
    let str = "YogarAjan";
    let vow = "aeiouAEIOU"
    let res =[];
    for(let i=0;i<=str.length;i++){
        if(vow.includes(str[i]))
        {
            res +=str[i]   
        }
    }
    console.log(res)   

    // for(cha of str){

    //     if(vow.includes(cha)){
    //         res.push(cha)
    //     }
    // }
    // console.log(res)
}
vowels()


//Pyramid

function squre(){
    let n = 5
    for(i=1;i<=n;i++){
        let sq = [];
        for(j=1;j<=n;j++){
            sq.push(j)
        }
        console.log(sq.join(""));
    }
}
squre();

function llt(){
    let n = 5;
    for(i=1;i<=n;i++){
        let lt ="" ;
        for(j=1;j<=n;j++){
            if(j<=i){
                lt += j
                
            }
        }
       
         console.log(lt);
    }
}
llt()

function lut(){
    let n=5;
    for(i=1;i<=n;i++){
        let ut = "";
        for(j=1;j<=n;j++){
            if(i>=j){
                ut += j;
            }
        }
        console.log(ut)
    }
}
lut();


function lut(){
    let n=5;
    for(i=1;i<=n;i++){
        let rt=[];
        for(j=1;j<=n;j++){
            if(j+i<=n+1){
                rt.push(j)
            }
        }
        console.log(rt.join(""))
    }
}
lut();


function rlt(){
    let n=5;
    let out="";
    for(let i=n;i>=1;i--){
        for(let j=1;j<=i;j++){
            out = out + " ";
        }
        for(let k=i;k<=n;k++){
            out = out + k + "";
        }
        out = out + "\n"
    }
    console.log(out)
}
rlt();

function rut(){
    let n=5;
    let out = "";
    for(let i=1;i<=n;i++){
        for(let j=1;j<=i;j++){
            out = out + "  ";
            for(let k=i;k<=n;k++){
                out = out +"* ";
            }
            out = out + "\n"
        } 
    }
    console.log(out)
}
rut();


// Leap Year
function leap(){
    let year = 2024
    if((year % 400 == 0) || (year % 4 == 0 && year % 100 !=0)){
        console.log("Leap")

    }

    else {
        console.log("Non - Leap")
    }
}
leap();

//Odd or Even
function oe(){
let num = 19
if(num % 2 == 0){
    console.log("Even")
}
else {
    console.log("Odd")
}
}
oe();

//Primary Numbers

function pn(num) {
    let prime = true
    for(let i=2;i<num;i++){
        if(num%i == 0){
            prime = false
        }
    }
    if(prime){
        console.log(num + " is prime");
    }
    else {
        console.log(num + " is non - prime");
        
    }
    
}
pn(16);

function cpn(){
    for (let i=20;i<=40;i++){
        let prime = true;
        for(let j=2;j<i;j++){
             if(i%j == 0){
                prime = false;
                break;
             }
        }
    if(prime){
        console.log(i)
    }
    // else{
    //     console.log("Non");
    // }
    }
}
cpn();