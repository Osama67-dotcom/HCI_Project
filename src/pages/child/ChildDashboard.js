"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import { DataContext } from "../../context/DataContext"
import "../../styles/child-dashboard.css"

export default function ChildDashboard() {
  const { user, logout } = useContext(AuthContext)
  const { children_data } = useContext(DataContext)
  const navigate = useNavigate()
  const childData = children_data[0]

  const menuItems = [
    { title: "Timeline", icon: "📜", path: "/child/timeline", color: "#D4A574" },
    { title: "Quizzes", icon: "❓", path: "/child/quiz", color: "#E8A87C" },
    { title: "Stories", icon: "📖", path: "/child/stories", color: "#F4B183" },
    { title: "Puzzles", icon: "🧩", path: "/child/puzzles", color: "#D9B896" },
    { title: "My Progress", icon: "📊", path: "/child/progress", color: "#C19A6B" },
    { title: "Friends", icon: "👥", path: "/child/friends", color: "#A68860" },
  ]

  return (
    <div className="child-dashboard">
      <header className="dashboard-header">
        <h1>🏛️ Egyptian History Academy</h1>
        <div className="header-actions">
          <span className="user-name">{user?.name || "Student"}</span>
          <button
            className="btn btn-logout"
            onClick={() => {
              logout()
              navigate("/login")
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <div className="stats-banner">
        <div className="stat-item">
          <span className="stat-label">Points</span>
          <span className="stat-value">{childData?.points || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Badges</span>
          <span className="stat-value">{childData?.badges?.length || 0}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Streak</span>
          <span className="stat-value">{childData?.streak || 0} days</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Activities</span>
          <span className="stat-value">{childData?.activitiesCompleted || 0}</span>
        </div>
      </div>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div
            key={item.title}
            className="menu-card"
            style={{ borderColor: item.color }}
            onClick={() => navigate(item.path)}
          >
            <div className="menu-icon" style={{ backgroundColor: item.color }}>
              {item.icon}
            </div>
            <h3>{item.title}</h3>
            <p>Start learning</p>
          </div>
        ))}
      </div>
    </div>
  )
}
