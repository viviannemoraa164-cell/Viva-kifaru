//class goes here 
class Dog{
    //properties 
    var name = "carly"
    var age = 46


    //member functions
    fun sleep(){
        println("$name can sleep")
    }
    fun jump (){
        println("$name can jump")
    }
    fun wiggle(){
        println("$name can wiggle")
    }
    fun race(){
        println("$name can race")
    }
    fun play(){
        println("$name can play")
    }

}

fun main(){
    //create dog object
    var dogObject = Dog()
    //print name
    println(dogObject.name)
    //print age
    println(dogObject.age)


    //print member functions
    dogObject.sleep ()
    dogObject.jump()
    dogObject.wiggle ()
    dogObject.race ()
    dogObject.play ()
}