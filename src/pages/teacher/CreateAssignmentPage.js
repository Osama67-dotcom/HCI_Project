"use client"

import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/teacher-page.css"

export default function CreateAssignmentPage() {
  const navigate = useNavigate()
  const { createAssignment } = useContext(DataContext)
  const [formData, setFormData] = useState({
    title: "",
    type: "quiz",
    dueDate: "",
    difficulty: "easy",
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    createAssignment(formData)
    alert("Assignment created successfully!")
    navigate("/teacher/dashboard")
  }

  return (
    <div className="teacher-page">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/teacher/dashboard")}>
          ← Back
        </button>
        <h1>Create Assignment</h1>
      </header>

      <form onSubmit={handleSubmit} className="assignment-form">
        <div className="form-group">
          <label>Assignment Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Activity Type</label>
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="quiz">Quiz</option>
            <option value="timeline">Timeline</option>
            <option value="story">Story</option>
            <option value="puzzle">Puzzle</option>
          </select>
        </div>

        <div className="form-group">
          <label>Difficulty Level</label>
          <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div className="form-group">
          <label>Due Date</label>
          <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} required />
        </div>

        <button type="submit" className="btn btn-primary">
          Create Assignment
        </button>
      </form>
    </div>
  )
}
