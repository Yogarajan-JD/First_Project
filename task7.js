//Banana -> check the "a" in Banana

function banana(){
    let str = "banana";
    // let fc = "a"
     let spl = str.split()
    // let spl = str.split(fc).length
    console.log(spl)
    let add=0

//     }

// banana()

   
    for(let i=0;i<=str.length;i++){

    if("a"==str.charAt(i))
    {
        // console.log("True")
        add++;
    }
    // else{
    //     // console.log("False")
    // }
    }
        console.log(add)

}

banana()