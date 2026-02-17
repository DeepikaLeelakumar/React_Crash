import { useState } from "react"


export default function Event(params) {
    const[message, setMessage]   = useState("");
    const handleChange = (event) => {
        setMessage(event.target.value);
    }

    return<>
     <h1>Event Handling example</h1>
     <input type="text" onChange={handleChange} placeholder="Enter Message" />
     <p>{message}</p>
 
    </>
}