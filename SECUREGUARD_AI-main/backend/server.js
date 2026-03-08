const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let logs = []
let vulnerability = null
let escrowStatus = "No Deposit"

app.post("/start-audit", (req, res) => {
    logs = []
    vulnerability = null
    escrowStatus = "50 WUSD Deposited"

    setTimeout(() => {
        logs.push("Scanning repository structure...")
    }, 1000)

    setTimeout(() => {
        logs.push("Found endpoint: /api/login")
    }, 2000)

    setTimeout(() => {
        logs.push("Testing SQL Injection payload...")
    }, 3000)

    setTimeout(() => {
        logs.push("🚨 SQL Injection Confirmed")
        vulnerability = {
            type: "SQL Injection",
            endpoint: "/api/login",
            impact: "Authentication Bypass",
            severity: "High"
        }
    }, 4000)

    setTimeout(() => {
        logs.push("Logging vulnerability to Weilchain...")
    }, 5000)

    setTimeout(() => {
        logs.push("Blockchain verification confirmed")
    }, 6000)

    setTimeout(() => {
        logs.push("💰 50 WUSD Released")
        escrowStatus = "Reward Released"
    }, 7000)

    res.json({ message: "Audit Started" })
})

app.get("/logs", (req, res) => {
    res.json({ logs })
})

app.get("/vulnerability", (req, res) => {
    res.json({ vulnerability })
})

app.get("/escrow", (req, res) => {
    res.json({ escrowStatus })
})

app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000")
})