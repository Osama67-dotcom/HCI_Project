"use client"

import { useContext, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/puzzles.css"

export default function PuzzlesPage() {
  const { puzzles, children_data, updateChildProgress } = useContext(DataContext)
  const navigate = useNavigate()

  const [selectedPuzzle, setSelectedPuzzle] = useState(null)
  const [isSolving, setIsSolving] = useState(false)

  // Matching state: left index -> chosen right text
  const [matchingAnswers, setMatchingAnswers] = useState({})

  // Wordsearch state: word -> found?
  const [foundWords, setFoundWords] = useState({})

  // Timeline state: array of event indices in current order
  const [timelineOrder, setTimelineOrder] = useState([])

  const [feedback, setFeedback] = useState("")
  const [hasSubmitted, setHasSubmitted] = useState(false)

  // ---------- Helpers ----------
  const shuffleArray = (arr) => {
    const copy = [...arr]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }

  // Build right-side options for matching puzzle
  const rightOptions = useMemo(() => {
    if (!selectedPuzzle || selectedPuzzle.type !== "matching") return []
    const rights = selectedPuzzle.pairs.map((p) => p.right)
    return shuffleArray(rights)
  }, [selectedPuzzle])

  const handleStartPuzzle = (puzzle) => {
    setSelectedPuzzle(puzzle)
    setIsSolving(true)
    setFeedback("")
    setHasSubmitted(false)

    // reset all per-type states
    setMatchingAnswers({})
    setFoundWords({})
    setTimelineOrder([])

    if (puzzle.type === "wordsearch") {
      const initial = {}
      puzzle.words.forEach((w) => {
        initial[w] = false
      })
      setFoundWords(initial)
    }

    if (puzzle.type === "timeline") {
      const indices = puzzle.events.map((_, idx) => idx)
      setTimelineOrder(shuffleArray(indices))
    }
  }

  const handleClosePuzzle = () => {
    setIsSolving(false)
    setSelectedPuzzle(null)
    setFeedback("")
    setHasSubmitted(false)
    setMatchingAnswers({})
    setFoundWords({})
    setTimelineOrder([])
  }

  // ---------- Matching logic ----------
  const handleMatchingChange = (leftIndex, value) => {
    setMatchingAnswers((prev) => ({
      ...prev,
      [leftIndex]: value,
    }))
  }

  const isMatchingCorrect = () => {
    if (!selectedPuzzle || selectedPuzzle.type !== "matching") return false
    const pairs = selectedPuzzle.pairs

    for (let i = 0; i < pairs.length; i++) {
      if (!matchingAnswers[i]) return false
      if (matchingAnswers[i] !== pairs[i].right) return false
    }
    return true
  }

  // ---------- Wordsearch logic ----------
  const toggleWordFound = (word) => {
    setFoundWords((prev) => ({
      ...prev,
      [word]: !prev[word],
    }))
  }

  const isWordsearchCorrect = () => {
    if (!selectedPuzzle || selectedPuzzle.type !== "wordsearch") return false
    for (const word of selectedPuzzle.words) {
      if (!foundWords[word]) return false
    }
    return true
  }

  // ---------- Timeline logic ----------
  const moveTimelineItem = (position, direction) => {
    setTimelineOrder((prev) => {
      const newOrder = [...prev]
      const target = position + direction
      if (target < 0 || target >= newOrder.length) return prev
      ;[newOrder[position], newOrder[target]] = [newOrder[target], newOrder[position]]
      return newOrder
    })
  }

  const isTimelineCorrect = () => {
    if (!selectedPuzzle || selectedPuzzle.type !== "timeline") return false
    const events = selectedPuzzle.events

    // Correct chronological order (ascending year)
    const correct = [...events].sort((a, b) => a.year - b.year)

    // User's order mapped to events
    const orderedByUser = timelineOrder.map((idx) => events[idx])

    if (orderedByUser.length !== correct.length) return false

    for (let i = 0; i < correct.length; i++) {
      if (orderedByUser[i].year !== correct[i].year) return false
    }
    return true
  }

  // ---------- Submit ----------
  const handleSubmit = () => {
    if (!selectedPuzzle) return

    setHasSubmitted(true)

    let isCorrect = false

    if (selectedPuzzle.type === "matching") {
      const unanswered = selectedPuzzle.pairs.some((_, i) => !matchingAnswers[i])
      if (unanswered) {
        setFeedback("Please match all pharaohs before submitting.")
        return
      }
      isCorrect = isMatchingCorrect()
    } else if (selectedPuzzle.type === "wordsearch") {
      const anyFound = Object.values(foundWords).some(Boolean)
      if (!anyFound) {
        setFeedback("Mark the words you have found in the grid before submitting.")
        return
      }
      isCorrect = isWordsearchCorrect()
    } else if (selectedPuzzle.type === "timeline") {
      if (!timelineOrder.length) {
        setFeedback("Arrange the events in the order you think is correct before submitting.")
        return
      }
      isCorrect = isTimelineCorrect()
    } else {
      setFeedback("This puzzle type is currently a static demo.")
      return
    }

    if (isCorrect) {
      setFeedback(`Great job! You solved the puzzle and earned ${selectedPuzzle.points} points.`)
      if (children_data && children_data[0]) {
        updateChildProgress(children_data[0].id, "puzzle", selectedPuzzle.points)
      }
    } else {
      setFeedback("Not quite right yet. Adjust your answers and try again!")
    }
  }

  // ---------- Render ----------
  return (
    <div className="puzzles-container">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/child/dashboard")}>
          ← Back
        </button>
      <h1>Solve Puzzles</h1>
      </header>

      {!isSolving ? (
        <div className="puzzles-grid">
          {puzzles.map((puzzle) => (
            <div key={puzzle.id} className="puzzle-card">
              <h3>{puzzle.title}</h3>
              <p>{puzzle.description}</p>
              <p className="puzzle-type">Type: {puzzle.type}</p>
              <p className="puzzle-points">Points: {puzzle.points}</p>
              <button className="btn btn-primary" onClick={() => handleStartPuzzle(puzzle)}>
                Solve Puzzle
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="puzzle-solver">
          <button className="btn-close" onClick={handleClosePuzzle}>
            ← Back
          </button>

          <h2>{selectedPuzzle.title}</h2>
          <p>{selectedPuzzle.description}</p>

          {/* MATCHING PUZZLE */}
          {selectedPuzzle.type === "matching" && (
            <div className="matching-puzzle">
              <p>Match each pharaoh (left) with their accomplishment (right).</p>

              <div className="matching-grid">
                {selectedPuzzle.pairs.map((pair, index) => (
                  <div key={index} className="matching-row">
                    <span className="matching-left">{pair.left}</span>
                    <span className="matching-arrow">→</span>
                    <select
                      className="matching-select"
                      value={matchingAnswers[index] || ""}
                      onChange={(e) => handleMatchingChange(index, e.target.value)}
                    >
                      <option value="">Select accomplishment…</option>
                      {rightOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* WORDSEARCH PUZZLE */}
          {selectedPuzzle.type === "wordsearch" && (
            <div className="wordsearch-puzzle">
              <p>Find the words in the grid, then mark each one as “found”.</p>

              {selectedPuzzle.grid && (
                <div className="wordsearch-grid">
                  {selectedPuzzle.grid.map((row, rIdx) => (
                    <div key={rIdx} className="wordsearch-row">
                      {row.map((cell, cIdx) => (
                        <span key={cIdx} className="wordsearch-cell">
                          {cell}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              <p>Words to find:</p>
              <div className="wordsearch-list">
                {selectedPuzzle.words.map((word) => (
                  <label key={word} className="wordsearch-item">
                    <input
                      type="checkbox"
                      checked={!!foundWords[word]}
                      onChange={() => toggleWordFound(word)}
                    />
                    <span>{word}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* TIMELINE PUZZLE */}
          {selectedPuzzle.type === "timeline" && (
            <div className="timeline-puzzle">
              <p>Arrange these events in chronological order (earliest at the top).</p>

              <div className="timeline-list">
                {timelineOrder.map((idx, position) => {
                  const event = selectedPuzzle.events[idx]
                  return (
                    <div key={idx} className="event-item">
                      <span className="event-text">
                        {event.text} ({event.year})
                      </span>
                      <div className="event-controls">
                        <button
                          type="button"
                          className="btn-small"
                          onClick={() => moveTimelineItem(position, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="btn-small"
                          onClick={() => moveTimelineItem(position, 1)}
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <button className="btn btn-primary" onClick={handleSubmit}>
            Submit Answer
          </button>

          {feedback && (
            <div className={`puzzle-feedback ${hasSubmitted ? "visible" : ""}`}>
              <p>{feedback}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
