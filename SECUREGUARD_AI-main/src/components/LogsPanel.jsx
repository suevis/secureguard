import ShaderBackground from "./ui/shader-background"

export default function LogsPanel({ logs, agentStatus }) {

const loading = agentStatus === "Running"

return (

<div className="processing">

{loading && (

<div className="shaderLoader">

<ShaderBackground />

<h2 className="loadingText">
AI Agents Processing...
</h2>

</div>

)}

{!loading && (

<div className="logsBox">

<h3>Processing Logs</h3>

{logs.map((log,index)=>(
<p key={index}>{log}</p>
))}

</div>

)}

</div>

)

}