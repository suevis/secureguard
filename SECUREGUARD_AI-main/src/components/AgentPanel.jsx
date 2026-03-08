export default function AgentPanel({ startAudit, agentStatus }) {

  return (

    <div className="sidebar">

      <h2 className="logo">SecureGuard</h2>

      <p className="sectionTitle">AGENTS</p>

      <div className="agentCard">Recon Agent</div>
      <div className="agentCard">Exploit Agent</div>
      <div className="agentCard">Verification Agent</div>

      <div className="statusBox">
        Status: <span>{agentStatus}</span>
      </div>

      <button className="startBtn" onClick={startAudit}>
        Start Audit
      </button>

    </div>

  )

}