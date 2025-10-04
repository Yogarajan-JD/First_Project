//callbackhell

function brush(a){
    setTimeout(() => {
        console.log("Time taken for brush 4000" )
        a()
    },4000);
}

function bath(b){
    setTimeout(() => {
        console.log("Time taken for bath 3000")
        b()
    }, 3000);
}
// brush(bath)
function eat(c){
    setTimeout(() => {
        console.log("Time taken for eat 5000")
        c()
    }, 5000);
}


function ready(d){
    setTimeout(() => {
        console.log("Time taken for ready 2000")
        d()
    }, 2000);
}

function relax(e){
    setTimeout(() => {
        console.log("Time taken for relax 500")
    }, 500);
}

// brush()
// bath()
// eat()
// ready()
// relax()

brush(()=>{
    bath(()=>{
        eat(()=>{
            ready(()=>{
                relax()
            })
        })
    })
})