"use client"

import { createContext, useState, useCallback } from "react"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const login = useCallback((email, password) => {
    // Dummy authentication - in real app, would call API
    const dummyUsers = {
      "child@test.com": { id: 1, name: "Ahmed", email: "child@test.com", userType: "child", password: "password123" },
      "parent@test.com": {
        id: 2,
        name: "Fatima",
        email: "parent@test.com",
        userType: "parent",
        password: "password123",
      },
      "teacher@test.com": {
        id: 3,
        name: "Dr. Karim",
        email: "teacher@test.com",
        userType: "teacher",
        password: "password123",
      },
    }

    const foundUser = dummyUsers[email]
    if (foundUser && foundUser.password === password) {
      setUser(foundUser)
      setIsAuthenticated(true)
      localStorage.setItem("user", JSON.stringify(foundUser))
      return { success: true }
    }
    return { success: false, error: "Invalid credentials" }
  }, [])

  const signup = useCallback((email, password, userType) => {
    const newUser = {
      id: Date.now(),
      email,
      userType,
      name: "",
      password,
    }
    setUser(newUser)
    setIsAuthenticated(true)
    localStorage.setItem("user", JSON.stringify(newUser))
    return { success: true }
  }, [])

  const updateProfile = useCallback(
    (profileData) => {
      const updatedUser = { ...user, ...profileData }
      setUser(updatedUser)
      localStorage.setItem("user", JSON.stringify(updatedUser))
    },
    [user],
  )

  const logout = useCallback(() => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("user")
  }, [])

  const value = {
    user,
    isAuthenticated,
    login,
    signup,
    updateProfile,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
