"use client"

import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import "../styles/auth.css"

export default function LoginPage() {
  const [email, setEmail] = useState("child@test.com")
  const [password, setPassword] = useState("password123")
  const [error, setError] = useState("")
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = login(email, password)
    if (result.success) {
      navigate("/child/dashboard")
    } else {
      setError(result.error)
    }
  }

  const handleDemoLogin = (userType) => {
    const demos = {
      child: { email: "child@test.com", password: "password123" },
      parent: { email: "parent@test.com", password: "password123" },
      teacher: { email: "teacher@test.com", password: "password123" },
    }
    const result = login(demos[userType].email, demos[userType].password)
    if (result.success) {
      navigate(`/${userType}/dashboard`)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Egyptian History Academy</h1>
        <p className="subtitle">Learn Ancient Egypt Through Play!</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="btn btn-primary">
            Login
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-title">Quick Demo Login:</p>
          <div className="demo-buttons">
            <button className="btn btn-demo" onClick={() => handleDemoLogin("child")}>
              Demo Child
            </button>
            <button className="btn btn-demo" onClick={() => handleDemoLogin("parent")}>
              Demo Parent
            </button>
            <button className="btn btn-demo" onClick={() => handleDemoLogin("teacher")}>
              Demo Teacher
            </button>
          </div>
        </div>

        <p className="auth-link">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  )
}
