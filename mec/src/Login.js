import React from 'react'
import './Login.css'
const Login=()=>{
    return(
        <>
        <div className="Login-page">
            <center>
            <h2>sign in required*</h2>
            <form>
                <div>👤<input type="name" placeholder="enter your name"/></div>
                 <div>
📧 <input type="email" placeholder="enter your email"/></div>
                <div>
🔒 <input type="password" placeholder="enter your password"/></div>
<div> 🏠 <input type="address" placeholder="enter your address"/></div>
                <div><a href="#" className='forgot'>forgot password?</a></div>

                <button type="submit">Login</button>
                
            </form>
            </center>
        </div>
        </>
    )
}
export default Login;