"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/parent-page.css"

export default function ChildProgressPage() {
  const { children_data } = useContext(DataContext)
  const navigate = useNavigate()
  const childData = children_data[0]

  return (
    <div className="parent-page">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/parent/dashboard")}>
          ← Back
        </button>
        <h1>{childData.name}'s Progress</h1>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Points</h4>
          <p className="big-number">{childData.points}</p>
        </div>
        <div className="stat-card">
          <h4>Quizzes Done</h4>
          <p className="big-number">{childData.quizzesCompleted}</p>
        </div>
        <div className="stat-card">
          <h4>Stories Read</h4>
          <p className="big-number">{childData.storiesRead}</p>
        </div>
        <div className="stat-card">
          <h4>Puzzles Solved</h4>
          <p className="big-number">{childData.puzzlesSolved}</p>
        </div>
      </div>

      <div className="mastery-chart">
        <h3>Topic Mastery</h3>
        {Object.entries(childData.topicMastery).map(([topic, level]) => (
          <div key={topic} className="chart-item">
            <label>{topic}</label>
            <div className="progress-bar">
              <div className="progress" style={{ width: `${level}%` }}></div>
            </div>
            <span>{level}%</span>
          </div>
        ))}
      </div>

      <div className="recommendations">
        <h3>Recommendations</h3>
        <p>Your child is doing great! Consider encouraging more practice in Battles topic.</p>
      </div>
    </div>
  )
}
