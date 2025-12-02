"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/progress.css"

export default function ProgressPage() {
  const { children_data } = useContext(DataContext)
  const navigate = useNavigate()
  const childData = children_data[0]

  return (
    <div className="progress-container">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/child/dashboard")}>
          ← Back
        </button>
        <h1>My Progress</h1>
      </header>

      <div className="progress-stats">
        <div className="stat-card">
          <h3>Total Points</h3>
          <p className="big-number">{childData.points}</p>
        </div>
        <div className="stat-card">
          <h3>Current Streak</h3>
          <p className="big-number">{childData.streak} days</p>
        </div>
        <div className="stat-card">
          <h3>Activities Completed</h3>
          <p className="big-number">{childData.activitiesCompleted}</p>
        </div>
      </div>

      <div className="badges-section">
        <h3>Badges Earned</h3>
        <div className="badges-list">
          {childData.badges.map((badge, i) => (
            <div key={i} className="badge">
              <span>🏆</span>
              <p>{badge}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mastery-section">
        <h3>Topic Mastery</h3>
        {Object.entries(childData.topicMastery).map(([topic, level]) => (
          <div key={topic} className="mastery-item">
            <label>{topic.charAt(0).toUpperCase() + topic.slice(1)}</label>
            <div className="progress-bar">
              <div className="progress" style={{ width: `${level}%` }}></div>
            </div>
            <span className="percentage">{level}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
