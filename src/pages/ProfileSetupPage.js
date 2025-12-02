"use client"

import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import "../styles/auth.css"

export default function ProfileSetupPage() {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [gradeLevel, setGradeLevel] = useState("")
  const [avatar, setAvatar] = useState("👦")
  const [language, setLanguage] = useState("english")
  const { user, updateProfile } = useContext(AuthContext)
  const navigate = useNavigate()

  const avatars = ["👦", "👧", "🧒", "👨", "👩", "🧑"]

  const handleSubmit = (e) => {
    e.preventDefault()
    const profileData = {
      name,
      age: user?.userType === "child" ? age : undefined,
      gradeLevel: user?.userType === "child" ? gradeLevel : undefined,
      avatar,
      language,
    }

    updateProfile(profileData)

    if (user?.userType === "child") {
      navigate("/child/dashboard")
    } else if (user?.userType === "parent") {
      navigate("/parent/dashboard")
    } else if (user?.userType === "teacher") {
      navigate("/teacher/dashboard")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Complete Your Profile</h1>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          {user?.userType === "child" && (
            <>
              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Your age"
                  min="5"
                  max="18"
                  required
                />
              </div>

              <div className="form-group">
                <label>Grade Level</label>
                <input
                  type="text"
                  value={gradeLevel}
                  onChange={(e) => setGradeLevel(e.target.value)}
                  placeholder="e.g., 5th Grade"
                  required
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Select Avatar</label>
            <div className="avatar-selector">
              {avatars.map((av) => (
                <button
                  key={av}
                  type="button"
                  className={`avatar-btn ${avatar === av ? "selected" : ""}`}
                  onClick={() => setAvatar(av)}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="english">English</option>
              <option value="arabic">العربية</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  )
}
