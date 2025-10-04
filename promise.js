//Promise

function roomclean(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let room=true
            if(room){
                resolve("Room is Cleaned")
            }
            else{
                reject("Room is not Cleaned")
            }
        },5000);
    })
}

function vessalewash(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let Vessales=true
            if(Vessales){
                resolve("Vessales are Washed")
            }
            else{
                reject("Vessales are not Washed")
            }
        },3000);
    })
}


function dresswash(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let dresh=false
            if(dresh){
                resolve("Washed all the cloths")
            }
            else{
                reject("not done my work")
            }
        },5000);
    })
}

//Promises:


// roomclean().then(val=>{console.log(val); return vessalewash()})
//             .then(val1=>{console.log(val1); return dresswash()})
//             .then(val2=>{console.log(val2); return console.log("All Works are eceuted successful");})
//             .catch(err=>{console.log("Error :", err)})


// async/await
async function work() {
try{
    let a=await roomclean()
    console.log(a)
    let b=await vessalewash()
    console.log(b)
    let c=await dresswash()
    console.log(c)
}    
catch(err){
    console.log("ERROR :", err)
}
}

work()