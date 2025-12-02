"use client"

import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/stories.css"

export default function StoriesPage() {
  const { stories } = useContext(DataContext)
  const navigate = useNavigate()
  const [selectedStory, setSelectedStory] = useState(null)
  const [isReading, setIsReading] = useState(false)

  const handleSelectStory = (story) => {
    setSelectedStory(story)
    setIsReading(true)
  }

  return (
    <div className="stories-container">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/child/dashboard")}>
          ← Back
        </button>
        <h1>Story Time</h1>
      </header>

      {!isReading ? (
        <div className="stories-grid">
          {stories.map((story) => (
            <div key={story.id} className="story-card" onClick={() => handleSelectStory(story)}>
              <div className="story-image">
                <img src={story.image || "/placeholder.svg"} alt={story.title} />
              </div>
              <h3>{story.title}</h3>
              <p className="period">{story.period}</p>
              <p className="difficulty">Difficulty: {story.difficulty}</p>
              <button className="btn btn-primary">Read Story</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="story-reader">
          <button className="btn-close" onClick={() => setIsReading(false)}>
            ← Back to Stories
          </button>
          <h2>{selectedStory.title}</h2>
          <img src={selectedStory.image || "/placeholder.svg"} alt={selectedStory.title} className="story-main-image" />
          <div className="story-content">
            <p>{selectedStory.content}</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsReading(false)}>
            Mark as Read
          </button>
        </div>
      )}
    </div>
  )
}
