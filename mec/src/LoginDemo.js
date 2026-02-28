import React from'react'
import './LoginDemo.css'
const LoginDemo=()=>{
    return(
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign In</title>
    <link rel="stylesheet" href="style.css">
    <div class="login-card">
        <div class="logo-icon">➔</div>
        
        <h2>Sign in with email</h2>
        <p>Make a new doc to bring your words, data,<br>and teams together. For free</p>

        <form action="#">
            <div class="input-group">
                <span class="icon">✉️</span>
                <input type="email" placeholder="Email" required>
            </div>

            <div class="input-group">
                <span class="icon">🔒</span>
                <input type="password" placeholder="Password" required>
                <span class="icon-right">👁️</span>
            </div>

            <a href="#" class="forgot-password">Forgot password?</a>

            <button type="submit" class="submit-btn">Get Started</button>
        </form>

        <div class="divider">
            <span>Or sign in with</span>
        </div>

        <div class="social-login">
            <button class="social-btn">G</button>
            <button class="social-btn">f</button>
            <button class="social-btn"></button>
        </div>
    </div>
    )
}