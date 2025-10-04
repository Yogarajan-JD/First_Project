//SetTimeOut

function timeout(){
    setTimeout(() => {
       console.log("Time delayes 3 sec"); 
    }, 3000);
}

timeout();


function brush(){
    setTimeout(() => {
        console.log("Time taken for brush 1000")
    },1000);
}


function bath(){
    setTimeout(() => {
        console.log("time taken for bath 300")
    }, 3000);
}

function eat()
{
    setTimeout(() => {
        console.log("Time taken to eat  1500")
    }, 1500);
}


function ready(){
    setTimeout(() => {
        console.log("Time taken to ready  1500")
    }, 5000);
}

function relax(){
    setTimeout(() => {
         console.log("Time taken to relax 200")
    }, 200);
}

// brush()
// bath()
// eat()
// ready()
// relax()

brush(()=>{
    bath(()=>{
        eat(()=>{
            ready(relax)
        })
    })
})