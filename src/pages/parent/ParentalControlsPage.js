"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../../styles/parent-page.css"

export default function ParentalControlsPage() {
  const navigate = useNavigate()
  const [settings, setSettings] = useState({
    quizzesEnabled: true,
    storiesEnabled: true,
    puzzlesEnabled: true,
    friendsEnabled: true,
    leaderboardEnabled: true,
  })

  const handleToggle = (key) => {
    setSettings({ ...settings, [key]: !settings[key] })
  }

  const handleSave = () => {
    alert("Parental controls updated!")
  }

  return (
    <div className="parent-page">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/parent/dashboard")}>
          ← Back
        </button>
        <h1>Parental Controls</h1>
      </header>

      <div className="controls-list">
        <div className="control-item">
          <label>Allow Quizzes</label>
          <input type="checkbox" checked={settings.quizzesEnabled} onChange={() => handleToggle("quizzesEnabled")} />
        </div>

        <div className="control-item">
          <label>Allow Stories</label>
          <input type="checkbox" checked={settings.storiesEnabled} onChange={() => handleToggle("storiesEnabled")} />
        </div>

        <div className="control-item">
          <label>Allow Puzzles</label>
          <input type="checkbox" checked={settings.puzzlesEnabled} onChange={() => handleToggle("puzzlesEnabled")} />
        </div>

        <div className="control-item">
          <label>Allow Friend Connections</label>
          <input type="checkbox" checked={settings.friendsEnabled} onChange={() => handleToggle("friendsEnabled")} />
        </div>

        <div className="control-item">
          <label>Show Leaderboard</label>
          <input
            type="checkbox"
            checked={settings.leaderboardEnabled}
            onChange={() => handleToggle("leaderboardEnabled")}
          />
        </div>
      </div>

      <button className="btn btn-primary" onClick={handleSave}>
        Save Controls
      </button>
    </div>
  )
}
