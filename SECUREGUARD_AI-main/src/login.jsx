import { useState } from "react"

import "./login.css"

export default function Login({ onLogin, goSignup }){

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")


  const handleLogin = async ()=>{

    try{
      // Mock local login
      onLogin()

    }catch(err){

      setError("ACCOUNT NOT FOUND")

    }

  }


  const handleGoogleLogin = async ()=>{

    try{
      // Mock local google login
      onLogin()

    }catch(err){

      setError(err.message)

    }

  }


  return(

    <div className="loginPage">

      <div className="loginCard">

        <h1 className="loginTitle">
        SECUREGUARD
        </h1>

        <p className="loginSub">
        AI SECURITY AUDIT SYSTEM
        </p>


        <button
        className="googleButton"
        onClick={handleGoogleLogin}
        >
        SIGN IN WITH GOOGLE
        </button>


        <input
        className="loginInput"
        placeholder="EMAIL"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        className="loginInput"
        placeholder="PASSWORD"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />


        <button
        className="loginButton"
        onClick={handleLogin}
        >
        LOGIN
        </button>


        {error && (
        <div className="errorBox">
        {error}
        </div>
        )}


        <div
        className="signupText"
        onClick={goSignup}
        >
        SIGN UP
        </div>

      </div>

    </div>

  )

}