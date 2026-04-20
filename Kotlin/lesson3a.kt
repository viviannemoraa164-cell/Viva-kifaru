fun main (){
    //for loops
    //example 1
    for (count in 1..10){
        println("the counter is $count")
    }
    //loop from 200 to 400
    for (count in 200..400){
        println("the counter is $count")
    }

    //loop year from 2000 to 2025
    for (count in 2000..2025){
        println("the year is $count")
    }

    //loop from 100 to 1
    for(count in 100 downTo 1){
        println(count)
    }
    //loop yr of elections
    for(year in 2007..2029 step 5){
        println(year)
    }
}