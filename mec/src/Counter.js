import React, { useState } from "react";
import './Counter.css'

const Counter=()=>{
    const[val,setVal]=useState(true)
    function change(){
        setVal(!val)
    }
    return(
        <div className="main">
        <div>
           <h1>{val?"true":"false"}</h1>
           <div className={val?"dark":"light"}></div>
           <button on onClick={change} className="btn">Click</button>
        </div>
        </div>
    );
}
export default Counter