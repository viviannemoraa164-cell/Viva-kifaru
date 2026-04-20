// class goes here
class Person{
    //properties/attributes
    var name="Scorpy"
    var age =20

    // Member functions
    fun eat(){
        println("$name can eat")
    }
    fun sleep(){
    println("$name can sleep")
}
    fun jump(){
        println("$name can jump")
    }      
    fun cry(){
        println("$name can cry")
    } 

}

fun main (){
    // create person object from person class 
    var personObject = Person()
    // print name 
    println(personObject.name)
    //print age
    println(personObject.age)

    //print member functions
    personObject.eat()
    personObject.sleep()
    personObject.jump()
    personObject.cry()
    
}