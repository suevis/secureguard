import "./App.css"
import { useState } from "react"
import { Component as Globe } from "./components/ui/interactive-globe"

const agents = [
  "Recon Agent",
  "Scanner Agent",
  "Exploit Agent",
  "Payload Agent",
  "Verification Agent",
  "Reward Agent"
]

export default function App() {

  const [activeAgent, setActiveAgent] = useState(-1)
  const [paused, setPaused] = useState(false)

  const [balance, setBalance] = useState(100)
  const [escrow, setEscrow] = useState("IDLE")
  const [status, setStatus] = useState("READY")

  const [auditFinished, setAuditFinished] = useState(false)

  const startAudit = () => {

    setStatus("SCANNING")
    setEscrow("PROCESSING")

    agents.forEach((_, i) => {

      setTimeout(() => {

        setActiveAgent(i)
        setPaused(true)

        setTimeout(() => {
          setPaused(false)
        }, 3000)

      }, i * 5000)

    })

    setTimeout(() => {

      setStatus("COMPLETED")
      setEscrow("FUNDS LOCKED")
      setBalance(b => b - 50)

      setAuditFinished(true)

    }, 30000)

  }

  return (

    <div className={`dashboard ${auditFinished ? "auditComplete" : ""}`}>

      {/* LEFT PANEL */}

      <div className="leftPanel">

        <div className="panelTitle">
          ● SECUREGUARD
        </div>

        <div className="agents">

          {agents.map((a, i) => (
            <div key={i} className="agentCard">
              {a}
            </div>
          ))}

        </div>

        <button className="startButton" onClick={startAudit}>
          START AUDIT
        </button>

      </div>


      {/* CENTER */}

      <div className="centerPanel">

        <div className="coreTitle">
          SECUREGUARD CORE
        </div>

        <div className="globeWrapper">

          <div className={`globeContainer ${auditFinished ? "globeShift" : ""}`}>

            <Globe
              size={650}
              activeAgent={activeAgent}
              paused={paused}
            />

          </div>

        </div>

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