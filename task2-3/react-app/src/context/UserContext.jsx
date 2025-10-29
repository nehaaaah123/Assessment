import React, { createContext, useState } from 'react'

export const UserContext = createContext()


export function UserProvider({ children }) {
  const [users, setUsers] = useState([
    {
      name: 'Neha Gupta',
      avatar: 'https://i.pravatar.cc/150?img=3',
      bio: 'Hey'
    }
  ])

  const addUser = (user) => {
    setUsers((prev) => [...prev, user])
  }
  const removeUser = (index) => {
    setUsers((prev) => prev.filter((_, i) => i !== index))
  }
  const updateUser = (index, updates) => {
    setUsers((prev) =>
      prev.map((user, i) => (i === index ? { ...user, ...updates } : user))
    )
  }

  return (
    <UserContext.Provider value={{ users, addUser, removeUser, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}
