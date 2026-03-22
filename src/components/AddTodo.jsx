import { useState } from "react"

export default function AddTodo({ onAdd }) {

  const [user, setUser] = useState("")

  // ✅ handleSubmit
  const handleSubmit = () => {
    if (user.trim() === "") return  // ignore empty
    onAdd(user)                     // send to App.jsx
    setUser("")                     // clear input
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Todos"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}
