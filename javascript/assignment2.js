let marks=200
if (marks>=0 &&marks <=30){
    console.log("failed");
    
}
else if(marks>31 && marks <=50){
    console.log("Below average");
    
}
else if (marks >51 && marks <=70){
    console.log("Above average");
    
}
else if(marks >70 && marks <=100){
    console.log("Excellent");
    
}
else{
    console.log("Invalid marks")
    
}
// example 2
let distance=100
if (distance>=0 && distance <=100){
    console.log("pay 5 USD");
    
}
else if(distance >101 && distance <=500){
    console.log("pay 10 USD");
    
}
else if(distance>501 && distance <=1000){
    console.log("pay 20 USD");
    
}
else if (distance>=1001){
    console.log("pay 40 USD");
    
}
else{
    console.log("Invalid distance");
    
}