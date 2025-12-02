"use client"

import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import "../../styles/teacher-dashboard.css"

export default function TeacherDashboard() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const menuItems = [
    { title: "Create Assignment", icon: "📝", path: "/teacher/assign" },
    { title: "Class Progress", icon: "📈", path: "/teacher/progress" },
    { title: "Student Assessment", icon: "✅", path: "/teacher/assessment" },
  ]

  return (
    <div className="teacher-dashboard">
      <header className="dashboard-header">
        <h1>Teacher Dashboard</h1>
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
          </div>
        ))}
      </div>
    </div>
  )
}
