// TodoList.jsx
import TodoItem from "./TodoItem"

export default function TodoList({ todos, onDelete, onComplete }) {
  return (
    <div>
      
{todos.length === 0 && <p>No todos yet!</p>}

      {/* ✅ Conditional — show "No todos yet!" message if todos is empty */}

      {/* ✅ .map() — loop through todos, render TodoItem for each */}

      
{todos.map(todo => (
  <TodoItem
    key={todo.id}
    todo={todo}
    onDelete={onDelete}
    onComplete={onComplete}
  />
))}
      {/* pass todo, onDelete, onComplete as props to each TodoItem */}

    </div>
  )
}
