"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/teacher-page.css"

export default function ClassProgressPage() {
  const navigate = useNavigate()
  const { classes } = useContext(DataContext)
  const classData = classes[0]

  return (
    <div className="teacher-page">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/teacher/dashboard")}>
          ← Back
        </button>
        <h1>{classData.name}</h1>
      </header>

      <div className="class-stats">
        <div className="stat-card">
          <h4>Total Students</h4>
          <p className="big-number">{classData.students}</p>
        </div>
        <div className="stat-card">
          <h4>Active This Week</h4>
          <p className="big-number">{classData.activeStudents}</p>
        </div>
        <div className="stat-card">
          <h4>Average Score</h4>
          <p className="big-number">{classData.averageScore}%</p>
        </div>
        <div className="stat-card">
          <h4>Completion Rate</h4>
          <p className="big-number">{classData.completionRate}%</p>
        </div>
      </div>

      <div className="assignment-overview">
        <h3>Active Assignments</h3>
        <p>Assignment 1: Old Kingdom Timeline - 15/30 completed</p>
        <p>Assignment 2: Pharaohs Quiz - 20/30 completed</p>
        <p>Assignment 3: Egyptian Stories - 12/30 completed</p>
      </div>
    </div>
  )
}
