"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import "../../styles/parent-dashboard.css"

export default function ParentDashboard() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const menuItems = [
    { title: "Child Progress", icon: "📊", path: "/parent/progress", description: "Track learning activity" },
    { title: "Screen Time", icon: "⏱️", path: "/parent/screen-time", description: "Manage usage limits" },
    { title: "Controls", icon: "🛡️", path: "/parent/controls", description: "Set restrictions" },
  ]

  return (
    <div className="parent-dashboard">
      <header className="dashboard-header">
        <h1>Parent Dashboard</h1>
        <div className="header-actions">
          <span>{user?.name}</span>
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

      <div className="dashboard-grid">
        {menuItems.map((item) => (
          <div key={item.title} className="dashboard-card" onClick={() => navigate(item.path)}>
            <div className="card-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
