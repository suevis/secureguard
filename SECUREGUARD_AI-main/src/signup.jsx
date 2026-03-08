import { useState } from "react"

import "./signup.css"

export default function Signup({ goBack }){

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [message,setMessage] = useState("")


  const handleSignup = async ()=>{

    try{
      // Mock local account creation
      setMessage("ACCOUNT CREATED")

    }catch(error){

      setMessage(error.message)

    }

  }


  return(

    <div className="signupPage">

      <div className="signupCard">

        <h1 className="signupTitle">
        CREATE ACCOUNT
        </h1>


        <input
        className="signupInput"
        placeholder="EMAIL"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />

        <input
        type="password"
        className="signupInput"
        placeholder="PASSWORD"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />


        <button
        className="signupButton"
        onClick={handleSignup}
        >
        SIGN UP
        </button>


        {message && (
        <div className="signupMessage">
        {message}
        </div>
        )}


        <div
        className="backLogin"
        onClick={goBack}
        >
        BACK TO LOGIN
        </div>

      </div>

    </div>

  )

}