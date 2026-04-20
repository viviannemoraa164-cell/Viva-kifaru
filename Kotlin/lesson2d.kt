fun main(){
    // student marks scenario
    // 0-30 you failed
    //31-50 below average
    //51-70 above average
    //71-100 excellent
    val marks=105
    if (marks >= 0 && marks <= 30){
        println("you failed")
    }else if(marks > 30 && marks <=50){
        println("below average")

    }else if(marks >50 && marks <=70){
        println("above average")
    }else if(marks >70 && marks <= 100){
        println("Excellent")
    }else{
        println("Invalid marks")
    }

}