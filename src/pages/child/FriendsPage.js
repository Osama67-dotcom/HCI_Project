"use client"

import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { DataContext } from "../../context/DataContext"
import "../../styles/friends.css"

export default function FriendsPage() {
  const { children_data } = useContext(DataContext)
  const navigate = useNavigate()
  const childData = children_data[0]
  /* Changed from 'weekly' to 'leaderboard' for clarity */
  const [viewType, setViewType] = useState("friends")

  const globalLeaderboard = [
    { rank: 1, name: "Ahmed", points: 1250, badges: 5, avatar: "🧒" },
    { rank: 2, name: "Fatima", points: 1100, badges: 4, avatar: "👧" },
    { rank: 3, name: "Omar", points: 950, badges: 3, avatar: "🧒" },
    { rank: 4, name: "Layla", points: 900, badges: 3, avatar: "👧" },
    { rank: 5, name: "Karim", points: 850, badges: 2, avatar: "🧒" },
    { rank: 6, name: "Noor", points: 800, badges: 2, avatar: "👧" },
    { rank: 7, name: "Hassan", points: 750, badges: 2, avatar: "🧒" },
    { rank: 8, name: "Zainab", points: 700, badges: 1, avatar: "👧" },
    { rank: 9, name: "Mohamed", points: 650, badges: 1, avatar: "🧒" },
    { rank: 10, name: "Hana", points: 600, badges: 1, avatar: "👧" },
  ]

  const friendsList = [
    { rank: 1, name: "Fatima", points: 1100, badges: 4, avatar: "👧" },
    { rank: 2, name: "Omar", points: 950, badges: 3, avatar: "🧒" },
    { rank: 3, name: "Layla", points: 900, badges: 3, avatar: "👧" },
  ]

  const currentLeaderboard = viewType === "friends" ? friendsList : globalLeaderboard

  return (
    <div className="friends-container">
      <header className="page-header">
        <button className="btn-back" onClick={() => navigate("/child/dashboard")}>
          ← Back
        </button>
        <h1>Friends & Leaderboard</h1>
      </header>

      <div className="leaderboard-tabs">
        <button className={`tab ${viewType === "friends" ? "active" : ""}`} onClick={() => setViewType("friends")}>
          My Friends
        </button>
        <button
          className={`tab ${viewType === "leaderboard" ? "active" : ""}`}
          onClick={() => setViewType("leaderboard")}
        >
          Global Leaderboard
        </button>
      </div>

      <div className="leaderboard">
        {currentLeaderboard.map((player) => (
          <div key={player.rank} className="leaderboard-entry">
            <div className="rank">#{player.rank}</div>
            <div className="avatar">{player.avatar}</div>
            <div className="player-info">
              <h4>{player.name}</h4>
              <p>
                {player.points} points • {player.badges} badges
              </p>
            </div>
            <button className="btn btn-secondary">View Profile</button>
          </div>
        ))}
      </div>
    </div>
  )
}
