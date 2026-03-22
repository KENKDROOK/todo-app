export default function TodoItem({ todo, onDelete, onComplete }) {
  return (
    <div>

      {/* ✅ strikethrough when completed */}
      <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
        {todo.text}
      </span>

      {/* ✅ Done / Undo button */}
      <button onClick={() => onComplete(todo.id)}>
        {todo.completed ? "↩️ Undo" : "✅ Done"}
      </button>

      {/* ✅ Delete button */}
      <button onClick={() => onDelete(todo.id)}>
        🗑️ Delete
      </button>

    </div>
  )
}
