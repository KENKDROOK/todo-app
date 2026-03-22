import { useState, useEffect } from "react"
import AddTodo  from "./components/AddTodo"
import TodoList from "./components/TodoList"

export default function App() {

  const [todos, setTodos] = useState([])
// ✅ LOAD from localStorage on page load
 useEffect(() => {
  const saved = localStorage.getItem("todos")
  if (saved) setTodos(JSON.parse(saved))
}, [])

// ✅ SAVE — only when todos has items
useEffect(() => {
  if (todos.length > 0) {                                 // ← add this line
    localStorage.setItem("todos", JSON.stringify(todos))
  }                                                       // ← add this line
}, [todos])

  // ✅ Add new todo
  const handleAdd = (text) => {
    const newTodo = {
      id:        Date.now(),
      text:      text,
      completed: false
    }
    setTodos([...todos, newTodo])
  }

  // ✅ Delete todo
  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // ✅ Complete todo
  const handleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    ))
  }

  return (
    <div>
      <h1>My Todos 📝</h1>
      <AddTodo  onAdd={handleAdd} />
      <TodoList todos={todos} onDelete={handleDelete} onComplete={handleComplete} />
    </div>
  )
}