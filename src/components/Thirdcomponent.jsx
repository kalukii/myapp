import { useState } from "react";

const Thirdcomponent=()=>{
    // declare state variables
    const [number, setNumber]=useState(10)
    const [marks,setMark]=useState(70)

    // create function to update number 
    const updatenumber=()=>{
        setNumber(number*5)
    }
    // function to update marks
    const updatemark=()=>{
        setMark(marks+20)
    }
    return(
        <div>
            <h1>Understanding React Hooks</h1>
            <h2>The current value is:{number}</h2>
            <button onClick={updatenumber}>Update the number</button><br /><br />
            <h2>Current marks are:{marks}</h2>
            <button onClick={updatemark}>Update mark</button>
        </div>

    )
}
export default Thirdcomponent