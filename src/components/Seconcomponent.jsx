const Secondcomponent=()=>{
    // here is where we declare our variables 
    let message="I love programming"
    let age=20 
    let name="Eugene"
    let county="Kiambu"
    let year=2008
    let month="May"
    return(
        <div>
            <h1>Understanding variables in ReactJS</h1>
            {/* bind message variable  */}
            <h2>{message}</h2>
            {/* bind age variable  */}
            <p>Boniface will be {age} years old next year</p>
            {/* bind my variables */}
            <p>The student {name} was born in the month of {month} in {year} in {county}</p>
        </div>
    )
}
export default Secondcomponent