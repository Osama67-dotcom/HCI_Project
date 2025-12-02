"use client"

import { createContext, useState } from "react"
import { dummyData } from "../data/dummyData"

export const DataContext = createContext()

export const DataProvider = ({ children }) => {
  const [children_data, setChildrenData] = useState(dummyData.children)
  const [quizzes, setQuizzes] = useState(dummyData.quizzes)
  const [stories, setStories] = useState(dummyData.stories)
  const [puzzles, setPuzzles] = useState(dummyData.puzzles)
  const [timeline, setTimeline] = useState(dummyData.timeline)
  const [assignments, setAssignments] = useState(dummyData.assignments)
  const [classes, setClasses] = useState(dummyData.classes)

  const updateChildProgress = (childId, activityType, score) => {
    setChildrenData((prevData) =>
      prevData.map((child) =>
        child.id === childId
          ? {
              ...child,
              points: child.points + score,
              activitiesCompleted: child.activitiesCompleted + 1,
            }
          : child,
      ),
    )
  }

  const createAssignment = (assignment) => {
    setAssignments([...assignments, { ...assignment, id: Date.now() }])
  }

  const value = {
    children_data,
    quizzes,
    stories,
    puzzles,
    timeline,
    assignments,
    classes,
    updateChildProgress,
    createAssignment,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}
