//
function bikepickup(no, name, Owner){
    return new Promise((resolve,reject)=>{
    setTimeout(() => {
        let bike = true
        if(bike){
        resolve(`Owner Name : "${Owner.toUpperCase()} \nBike No : ${no} \nModel Name : ${name}\n`);
        }
        else{
            reject("Check the details('_')\n")
        }
        
    },5000);
})

}

function servicetime(sp, ser, sc){
     
  return new Promise((resolve,reject) =>{
    setTimeout(() => {
         let service = true
         if(service){
             resolve(`Service Person : "${sp.toUpperCase()} \nTypes of Services : ${ser} \nService Cost : ${sc} \nService Completed....\n`);
         }

         else{
            reject("Service Not Complete('_')\n");
         }
    }, 6000);
  })
}

function delevery(){
   
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let dele = true
            if(dele)
            {
                 resolve('Your Bike is ready to Delever :)')
            }
            else{
                reject("Your Bike is Ready but Not Ready to Delever ('_')");
            }
            
        }, 4000);

    })
}


async function done(){
    try{
    let a = await bikepickup("TN67BQ6481","Radeon","Yoga")
    console.log(a);
    let b = await servicetime("Raja", "Oil Change",500);
    console.log(b); 
    let c = await delevery()
    console.log(c);
    }

    catch(err){
        console.log("ERROR!",err)

    }

}

done()