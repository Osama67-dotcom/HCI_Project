"use client"

import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import { AuthContext } from "../../context/AuthContext"
import "../../styles/quiz.css"

export default function QuizPage() {
  const { quizzes, children_data, updateChildProgress } = useContext(DataContext)
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  const [selectedQuiz, setSelectedQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizComplete, setQuizComplete] = useState(false)

  const handleSelectQuiz = (quiz) => {
    setSelectedQuiz(quiz)
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
    setQuizComplete(false)
  }

  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null && selectedQuiz) {
      const isCorrect = selectedAnswer === selectedQuiz.questions[currentQuestion].correct
      const points = isCorrect ? 10 : 5
      setScore((prev) => prev + points)
      setAnswered(true)
    }
  }

  const handleNextQuestion = () => {
    if (!selectedQuiz) return

    if (currentQuestion < selectedQuiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setAnswered(false)
      setSelectedAnswer(null)
    } else {
      // last question -> complete quiz
      if (children_data && children_data[0]) {
        updateChildProgress(children_data[0].id, "quiz", score)
      }
      setQuizComplete(true)
    }
  }

  const handleRetake = () => {
    // reset all quiz state so render never tries to read selectedQuiz.questions when it's null
    setQuizComplete(false)
    setSelectedQuiz(null)
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
  }

  // Safety guard: if for any reason quizComplete is true but selectedQuiz is missing
  if (quizComplete && !selectedQuiz) {
    return (
      <div className="quiz-container">
        <div className="quiz-complete">
          <h2>Quiz Complete! 🎉</h2>
          <p>Your score has been saved.</p>
          <button className="btn btn-primary" onClick={handleRetake}>
            Choose Another Quiz
          </button>
        </div>
      </div>
    )
  }

  if (quizComplete) {
    return (
      <div className="quiz-container">
        <div className="quiz-complete">
          <h2>Quiz Complete! 🎉</h2>
          <div className="final-score">
            <p>Your Score:</p>
            <h1>
              {score}/{selectedQuiz.questions.length * 10}
            </h1>
          </div>
          <p className="score-percentage">
            {Math.round((score / (selectedQuiz.questions.length * 10)) * 100)}%
          </p>
          <button className="btn btn-primary" onClick={handleRetake}>
            Choose Another Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-container">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/child/dashboard")}>
          ← Back
        </button>
        <h1>Quiz Adventure</h1>
      </header>

      {!selectedQuiz ? (
        <div className="quiz-selection">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="quiz-card" onClick={() => handleSelectQuiz(quiz)}>
              <h3>{quiz.topic}</h3>
              <p className="difficulty">{quiz.difficulty.toUpperCase()}</p>
              <p className="question-count">{quiz.questions.length} Questions</p>
              <button className="btn btn-primary">Start Quiz</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="quiz-question">
          <div className="progress-bar">
            <div
              className="progress"
              style={{
                width: `${((currentQuestion + 1) / selectedQuiz.questions.length) * 100}%`,
              }}
            ></div>
          </div>

          <h2>
            Question {currentQuestion + 1}/{selectedQuiz.questions.length}
          </h2>
          <p className="question-text">
            {selectedQuiz.questions[currentQuestion].question}
          </p>

          <div className="options">
            {selectedQuiz.questions[currentQuestion].options.map((option, index) => {
              const isCorrect = index === selectedQuiz.questions[currentQuestion].correct
              const isSelected = index === selectedAnswer

              return (
                <button
                  key={index}
                  className={`option-btn
                    ${isSelected ? "selected" : ""}
                    ${answered && isCorrect ? "correct" : ""}
                    ${answered && isSelected && !isCorrect ? "incorrect" : ""}
                  `}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={answered}
                >
                  {option}
                </button>
              )
            })}
          </div>

          {answered ? (
            <div className="feedback">
              <p className="explanation">
                {selectedQuiz.questions[currentQuestion].explanation}
              </p>
              <button className="btn btn-primary" onClick={handleNextQuestion}>
                {currentQuestion < selectedQuiz.questions.length - 1
                  ? "Next Question"
                  : "See Results"}
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary"
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
            >
              Submit Answer
            </button>
          )}
        </div>
      )}
    </div>
  )
}
