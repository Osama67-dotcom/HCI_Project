"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../../styles/teacher-page.css"

export default function StudentAssessmentPage() {
  const navigate = useNavigate()
  const [selectedStudent, setSelectedStudent] = useState(null)

  const students = [
    { id: 1, name: "Ahmed", quizScore: 85, storiesRead: 8, puzzlesSolved: 10, status: "On Track" },
    { id: 2, name: "Fatima", quizScore: 72, storiesRead: 5, puzzlesSolved: 7, status: "Needs Help" },
    { id: 3, name: "Omar", quizScore: 90, storiesRead: 10, puzzlesSolved: 12, status: "Advanced" },
  ]

  return (
    <div className="teacher-page">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/teacher/dashboard")}>
          ← Back
        </button>
        <h1>Student Assessment</h1>
      </header>

      <div className="student-table">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Quiz Score</th>
              <th>Stories</th>
              <th>Puzzles</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.quizScore}%</td>
                <td>{student.storiesRead}</td>
                <td>{student.puzzlesSolved}</td>
                <td>
                  <span className={`status ${student.status.toLowerCase().replace(" ", "-")}`}>{student.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
