export default function ReportPanel({
  vulnerability,
  escrowStatus,
  walletBalance
}) {

  return (

    <div className="walletPanel">

      <h3>Wallet</h3>

      <div className="card">

        <p>Balance</p>
        <h2>{walletBalance} WUSD</h2>

      </div>

      <div className="card">

        <p>Escrow Status</p>
        <h4>{escrowStatus}</h4>

      </div>

      {vulnerability && (

        <div className="card">

          <h4>Vulnerability Detected</h4>

          <p>Type: {vulnerability.type}</p>
          <p>Endpoint: {vulnerability.endpoint}</p>
          <p>Impact: {vulnerability.impact}</p>
          <p>Severity: {vulnerability.severity}</p>

        </div>

      )}

    </div>

  )

}