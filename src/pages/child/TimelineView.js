"use client"

import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/timeline.css"

export default function TimelineView() {
  const { timeline } = useContext(DataContext)
  const navigate = useNavigate()
  const [selectedPeriod, setSelectedPeriod] = useState(null)

  return (
    <div className="timeline-container">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/child/dashboard")}>
          ← Back
        </button>
        <h1>Interactive Timeline</h1>
      </header>

      <div className="timeline-view">
        {timeline.map((period, index) => (
          <div key={period.id} className="timeline-item">
            <div className="timeline-dot" onClick={() => setSelectedPeriod(period.id)}></div>
            <div className={`timeline-content ${selectedPeriod === period.id ? "expanded" : ""}`}>
              <h3>{period.period}</h3>
              <p className="date-range">{period.dateRange}</p>
              <p className="description">{period.description}</p>

              {selectedPeriod === period.id && (
                <div className="events-list">
                  <h4>Key Events:</h4>
                  {period.events.map((event) => (
                    <div key={event.title} className="event">
                      <strong>{event.title}</strong>
                      <p>{event.description}</p>
                      <small>{event.year}</small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
