// using functions with parameters,create a function to check gender of a person 
// NB:male or female or others
let gender=("female")
function checkgender(gender){
    if (gender=="female"){

        console.log("Qualified to be female");
    }

    else if(gender=="male"){
        console.log("you are male");
        
    }
    else{
        console.log("you are others");
        
    }
}
// call the function 
checkgender("female")