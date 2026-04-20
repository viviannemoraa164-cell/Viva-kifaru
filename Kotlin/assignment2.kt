fun main(){
    //check price to win
    val price=400
    if(price >= 0 && price <=100){
        println("You do not qualify")
    }else if(price >100 && price <=400){
        println("You win a smartphone")
    }else if(price > 400 && price <=1000){
        println("You win a laptop")
    }else if(price > 1000){
        println("You win a trip to canada")
    }else{
        println("Invalid price")
    }

    




}