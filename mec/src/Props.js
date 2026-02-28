import React,{useState} from"react";
import'./Props.css'

const Props=()=>{
    const[val,setVal]=useState(true)
    function change(){
        setVal(!val);
    }
    return(
        <div className={val?"main":"main1"}>
        <div className={val?"dark":"light"}></div>
        <div>
            <div className={val?"dark":"light"}></div>
            <h1>{val?"true":"false"}</h1>
            <button className="btn" onClick={change}>Click</button>
        </div>
        </div>
    );
}
export default Props