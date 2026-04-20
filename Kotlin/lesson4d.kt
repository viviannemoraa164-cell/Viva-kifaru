fun main (){
    //addition
    fun addition(num1 :Int, num2 : Int){
        val answer =num1+num2
        println("sum is $answer")

    }
    //call the function
    addition(40,345)


    // multiplacation
    fun multiplacation(num1 :Int , num2 :Int){
        val answer=num1*num2 
        println("product is $answer")
    }
    //call the function
    multiplacation(45,9)

    // subtract   
    fun subtraction(num1 :Int , num2 :Int){
        val answer=num1-num2 
        println("difference is $answer")
    }
    //call the function
    subtraction(779,42)


    // if number is odd or even
    fun checkoddeven(number:Int){
        if(number %2 ==0){
        println("Even number")
        }
        else{
        println("odd number")
    }
}
    //call the function 
    checkoddeven(5)
    }
    


