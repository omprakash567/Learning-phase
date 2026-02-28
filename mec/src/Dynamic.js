import React, { useState } from "react";
//import './Props.css'
const Props=({test})=>{
    return(
        <div className="main">
        <div>
           <h1>{test[1].id}</h1>
           <button className="btn">Click</button>
        </div>
        </div>
    );
}
export default Dynamic