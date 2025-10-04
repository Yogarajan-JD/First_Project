//callback 

function orderfood(inputfunction){
    setTimeout(() => {
        console.log("I Order the food")
        inputfunction();
    },3000);
}

function eatfood(){
    console.log("I am going to eat food")
}

orderfood(eatfood)