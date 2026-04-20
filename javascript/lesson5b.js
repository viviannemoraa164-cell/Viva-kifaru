// arrow functions and parameters
// example 1
const greeting = (name) =>{
    console.log("Hello " + name);
    
}
// call the function 
greeting("Shawn")
greeting("scorpy")

// example 2
const mycounty = (county) =>{
    console.log("My county is " + county);
    
}
// call the function 
mycounty("Nairobi")
mycounty("mura'nga")

// example 3
const addition=(num1,num2)=>{
    let answer=num1+num2
    console.log("the sum is " + answer);
    
}
// call the function 
addition(50,100)

const subtraction =(num1,num2) =>{
    let answer=num1-num2
    console.log("difference is " + answer);
    

}
// call the function 
subtraction(40,31)

const multiplacation =(num1,num2) =>{
    let answer=num1*num2
    console.log("product is " + answer);
    
}
// call the function
multiplacation(67,43)

const checklight=(light) =>{
    if(light=="red"){

        console.log("stop");
    }
    else if(light=="orange"){

        console.log("wait kiasi");
    }
    else if(light="green"){
        console.log("Toka hapaa");
        
    }
    else{
        console.log("invalid option");
        
    }
        
        

}
// call the function 
checklight("red")