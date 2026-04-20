// class goes here 
class  Square {
 

    
        //properties
        var side = 5
        //member function
        fun area(){
            val answer = side * side
            println("Area is $answer")
            
        }
        
        fun perimeter (){
            val answer = side * 4
            println("Perimeter is $answer")
        }
    
}

     fun main(){
        //create a square object
        var squareObject = Square()
        //print member functions
        squareObject.area()
        squareObject.perimeter()


     }