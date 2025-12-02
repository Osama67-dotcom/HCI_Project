"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../../styles/parent-page.css"

export default function ScreenTimeSettingsPage() {
  const navigate = useNavigate()
  const [dailyLimit, setDailyLimit] = useState(60)
  const [startTime, setStartTime] = useState("15:00")
  const [endTime, setEndTime] = useState("17:00")

  const handleSave = () => {
    alert("Screen time settings saved!")
  }

  return (
    <div className="parent-page">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/parent/dashboard")}>
          ← Back
        </button>
        <h1>Screen Time Settings</h1>
      </header>

      <div className="settings-form">
        <div className="form-group">
          <label>Daily Time Limit (minutes)</label>
          <select value={dailyLimit} onChange={(e) => setDailyLimit(e.target.value)}>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </div>

        <div className="form-group">
          <label>Allowed Start Time</label>
          <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Allowed End Time</label>
          <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </div>

        <button className="btn btn-primary" onClick={handleSave}>
          Save Settings
        </button>
      </div>

      <div className="usage-chart">
        <h3>Usage This Week</h3>
        <p>Monday: 45 min | Tuesday: 60 min | Wednesday: 50 min | Thursday: 65 min | Friday: 55 min</p>
      </div>
    </div>
  )
}
