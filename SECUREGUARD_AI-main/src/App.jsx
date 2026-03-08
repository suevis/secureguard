import { useState, useEffect } from "react"
import "./App.css"

import Login from "./Login"
import Signup from "./Signup"

import { Component as Globe } from "./components/ui/interactive-globe"

const agents = [
  "Recon Agent",
  "Scanner Agent",
  "Exploit Agent",
  "Payload Agent",
  "Verification Agent",
  "Reward Agent"
]

export default function App(){

  const [page,setPage] = useState("login")
  const [loggedIn,setLoggedIn] = useState(false)

  const [projectSetup,setProjectSetup] = useState(true)

  const [company,setCompany] = useState("")
  const [codebase,setCodebase] = useState("")
  const [deposit,setDeposit] = useState("")

  const [activeAgent,setActiveAgent] = useState(-1)
  const [paused,setPaused] = useState(false)

  const [balance,setBalance] = useState(0)
  const [escrow,setEscrow] = useState("IDLE")
  const [status,setStatus] = useState("READY")

  const [flowState,setFlowState] = useState(false)


/* RESTART SYSTEM */

const restartSystem = ()=>{

  setCompany("")
  setCodebase("")
  setDeposit("")

  setBalance(0)

  setProjectSetup(true)

  setStatus("READY")
  setEscrow("IDLE")

  setFlowState(false)

  setActiveAgent(-1)

}



/* LOGIN ROUTING */

if(!loggedIn){

  if(page === "login"){
    return (
      <Login
        onLogin={()=>setLoggedIn(true)}
        goSignup={()=>setPage("signup")}
      />
    )
  }

  if(page === "signup"){
    return (
      <Signup
        goBack={()=>setPage("login")}
      />
    )
  }

}



/* PROJECT SETUP */

const handleProjectStart = ()=>{

  if(!company || !codebase || !deposit) return

  setBalance(Number(deposit))

  setProjectSetup(false)

}



/* START AUDIT */

const startAudit = ()=>{

  setStatus("SCANNING")
  setEscrow("PROCESSING")

  agents.forEach((_,i)=>{

    setTimeout(()=>{

      setActiveAgent(i)

      setPaused(true)

      setTimeout(()=>{
        setPaused(false)
      },3000)

    },i*5000)

  })


  setTimeout(()=>{

    setStatus("COMPLETED")
    setEscrow("FUNDS LOCKED")

    setFlowState(true)

  },30000)

}



return(

<div className="dashboard">


{/* START AGAIN */}

<div className="restartBtn" onClick={restartSystem}>
START AGAIN
</div>



{/* LEFT PANEL */}

<div className="leftPanel">

<div className="panelTitle">
SECUREGUARD
</div>


{!projectSetup && (

<div className="projectInfo">

<div className="agentCard">
COMPANY: {company}
</div>

<div className="agentCard">
CODEBASE: {codebase}
</div>

</div>

)}


{!projectSetup && (

<button
className="startButton"
onClick={startAudit}
>
START AUDIT
</button>

)}


</div>



{/* CENTER PANEL */}

<div className="centerPanel">

<div className="coreTitle">
SECUREGUARD CORE
</div>


<div className={`globeWrapper ${flowState ? "globeFlow" : ""}`}>

<Globe
size={650}
activeAgent={activeAgent}
paused={paused}
/>

</div>


{/* SECURITY ANALYSIS PANEL */}

<div className={`analysisPanel ${flowState ? "analysisShow" : ""}`}>

<div className="analysisBox">

<h2>SECURITY ANALYSIS</h2>

<p>Awaiting vulnerability results...</p>

</div>

</div>



{/* SETUP PANEL */}

{projectSetup && (

<div className="setupPanel">

<div className="setupBox">

<h2>PROJECT INITIALIZATION</h2>

<input
className="setupInput"
placeholder="COMPANY NAME"
value={company}
onChange={(e)=>setCompany(e.target.value)}
/>

<input
className="setupInput"
placeholder="CODEBASE"
value={codebase}
onChange={(e)=>setCodebase(e.target.value)}
/>

<input
className="setupInput"
placeholder="WUSD AMOUNT"
value={deposit}
onChange={(e)=>setDeposit(e.target.value)}
/>

<button
className="setupButton"
onClick={handleProjectStart}
>
INITIALIZE
</button>

</div>

</div>

)}



<div className="modeBar">
<div className="mode">{status}</div>
</div>

</div>



{/* RIGHT PANEL */}

<div className="rightPanel">

<div className="panelTitle">
WALLET SYSTEM
</div>

<div className="walletBox">

<div className="walletRow">
BALANCE
<span>{balance} WUSD</span>
</div>

<div className="walletRow">
ESCROW
<span>{escrow}</span>
</div>

<div className="walletRow">
STATUS
<span>{status}</span>
</div>

</div>

<div className="walletBox">

<div className="walletRow">
CONTRACT
<span>CONNECTED</span>
</div>

<div className="walletRow">
NETWORK
<span>WEILCHAIN</span>
</div>

</div>

</div>

</div>

)

}