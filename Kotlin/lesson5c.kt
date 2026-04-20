//parent class
open class Animal {
    fun eat (){
        println("An animal can eat")
    }
}

// child class 
class Dog : Animal (){
    fun protect (){
        println("A dog can protect")
    }
    fun smell(){
        println("A dog can smell")
    }
}

fun main (){
    //create a dog object
    var dogObject = Dog ()
    dogObject.protect ()
    dogObject.smell ()
    dogObject.eat ()


}