import "../../App.css"
import { useState } from "react";
export default function State() {
    const[count , setCount]= useState(0);
    const handleClick = ()=>{
        setCount(count+1);
    }
    return <>
       
      <h1>State Example</h1>
      <h3>Counter {count}</h3>
      <button  onClick={handleClick} className="bg-color">Increment</button>
    </>
}