//
class Student_details{

    constructor(name,rollno,std,tamil,eng,maths,sce,social,total,avg,grade){
        this.name=name;
        this.rollno=rollno;
        this.std=std;
        this.tamil=tamil;
        this.eng=eng;
        this.maths=maths;
        this.sce=sce;
        this.social=social;
        this.total=total;
        this.avg=avg;
        this.grade=grade;
    }
    
    stu_details(){
        console.log("Name : ",this.name);
        console.log("Roll No : ",this.rollno);
        console.log("Standerd : ",this.std)
    }

    subject_check() {
        if(this.tamil>=35 && this.tamil<=100){
            console.log("Tamil :",this.tamil," : Pass")
        }
           else if(this.tamil<=34){
            console.log("Tamil :",this.tamil," : Fail")
           }
           else{
            console.log("Tamil : ",this.tamil,"Re-check the Marks")
           }
        
        if(this.eng>=35 && this.eng<=100){
            console.log("Enlish : ",this.eng," : Pass");
        }
           else if(this.eng<=34){
            console.log("English :",this.eng," : Fail")
           }
           else{
            console.log("English : ",this.eng,"Re-check the marks")
           }

        
        if(this.maths>=35 && this.maths<=100){
            console.log("Maths : ",this.maths," : Pass");
        }
           else if(this.maths<=34){
            console.log("Maths :",this.maths," : Fail")
           }
           else{
            console.log("Maths : ",this.maths,"Re-check the Marks");
           }

        
        if(this.sce>=35 && this.sce<=100){
            console.log("Science : ",this.sce," : Pass");
        }
           else if(this.sce<=34){
            console.log("Science :",this.sce," : Fail")
           }
           else{
            console.log("Science : ",this.sce,"Re-check the Marks");
           }
        
           
        if(this.social>=35 && this.social<=100){
            console.log("Social : ",this.social," : Pass");
        }
            else if(this.social<=34){
            console.log("Social :",this.social," : Fail");
            }
            else{
                console.log("Social : ",this.social," : Re-check the Numbers");
            }
        
    }

    sum(){
        this.total=this.tamil+this.eng+this.maths+this.sce+this.social
        console.log("Total :\t",this.total)
        this.avg=this.total/5
        console.log("Average :\t",this.avg);

        if(this.avg>=85 && this.avg<=100){
            console.log("Grade : 'A+'")
            console.log("----------------------------------------------------------------------")
        }
        else if(this.avg>=75 && this.avg<=84){
            console.log("Grade : 'A'");
            console.log("----------------------------------------------------------------------")
        }
        else if(this.avg>=65 && this.avg<=74){
            console.log("Grade : 'B'");
            console.log("----------------------------------------------------------------------")
        }
        else if(this.avg>=45 && this.avg<=64){
            console.log("Grade : 'C'");
            console.log("----------------------------------------------------------------------")
        }
        else if(this.avg>=35 && this.avg<=44){
            console.log("Grade : 'D'");
            console.log("----------------------------------------------------------------------")
        }
        else if(this.avg<=34){
            consolelog("Grade : 'E' Bring Your Parents Tomorrow");
            console.log("----------------------------------------------------------------------")
        }
        else{
            console.log("Pls Re-check the Marks and Total")
            console.log("----------------------------------------------------------------------")
        }
    }
}
   let yoga = new Student_details("Yoga","101","10th",100,100,100,100,100)
    yoga.stu_details()
    yoga.subject_check()
    yoga.sum()

    let raja = new Student_details("Raja","102","10th",99,98,97,96,94);
    raja.stu_details();
    raja.subject_check();
    raja.sum();


