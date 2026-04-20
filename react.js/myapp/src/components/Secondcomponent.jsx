const Secondcomponent =() =>{
    // here is where we declare our variables
    let message ="I love proggramming"
    let age =20
    let country ="Canada"
    let distance = 100
    let weight = 27
    return(
        <div>
            <h1>Understanding variables in Reactjs</h1>
            {/* bind message variable  */}
            <h2>{message}</h2>
            {/* bind age variable  */}
            <p>Boniface will be {age} years old next year</p>
            {/* Bind country variable  */}
            <p>{country} is like a continent</p>
            {/* Bind distance variable */}
            <p>Approximately from ronald ngala to quickmart is {distance} to and from </p>
            {/* bind weight variable */}
            <p>A baby who is a giant can be {weight} kgs approximated</p>


        </div>
    )
}
export default Secondcomponent