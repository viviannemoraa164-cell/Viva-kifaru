import {useState} from  "react";
const Thirdcomponent = () =>{

    // declare state variables
    const [number ,setNumber] = useState(10)
    const [marks , setMarks] =useState(75)
    const [school,setSchool] =useState("Modcom")
    const [name,setName] =useState("ian")
    const [city,setCity] =useState("Kigali")
    const [animal,setAnimal] =useState("puppy")
    // create function to update number
    const Updatenumber = () => {
        setNumber(number * 5)
    }
    // function to update marks
    const Updatemarks = () =>{
        setMarks(marks + 4)
    }
    // function to update school 
    const Updateschool = () => {
        setSchool("Faustina High")
    }
    // function to update name 
    const UpdateName = () =>{
        setName("shawn")
    }
    // function to update city 
    const UpdateCity = () =>{
        setCity("Madrid")
    }
    // update animal 
    const UpdateAnimal = () =>{
        setAnimal("chihuahua")
    }
    return(
        <div>
            <h1>Understanding React hooks</h1>
            <h2>The current value is :{number}</h2>

            <button onClick={Updatenumber}>Update the number</button>
            <h2>Our marks is {marks}</h2>
            <button onClick={Updatemarks}>Update marks</button>
            <h2>The current school is {school}</h2>
            <button onClick={Updateschool}>update the school</button>
            <h2>The big guy was {name} who was in the complications</h2>
            <button onClick={UpdateName}>change the name</button>
            <h2>Current city is {city} </h2>
            <button onClick={UpdateCity}>update the city</button>
            <h2>What do pple prefer in a {animal}</h2>
            <button onClick={UpdateAnimal}>change animal</button>


        </div>
    )
}
export default Thirdcomponent