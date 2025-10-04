//class

class Info{
    name="Yoga"
    age=26
    job= "QA Analyst"

    details(){
        console.log("My name is ",this.name,"My age is ", this.age,"My job is ",this.job)
    }
}

let get=new Info
console.log(get.name)

get.details()



//Constructor
class movie{
    constructor(name,lang,price,time){
        this.name=name
        this.lang=lang
        this.price=price
        this.time=time
    }

    print(){
        console.log("The Movie name is :",this.name.toUpperCase())
        console.log(`The Language is : ${this.lang}`)  //JQuery
        console.log("The Price is :", this.price)
        console.log(`The time is ${this.time}`)
    }
}

let eleven = new movie("Eleven","Tamil",200,"7:00 PM")
eleven.print()

let Jhon = new movie("Jhon Wick", "English", 120,"4:00 PM")
Jhon.print()