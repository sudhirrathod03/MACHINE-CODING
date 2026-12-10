
import style from "./todo.module.css";
import { useState } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);

  function addTask() {
    if (!task.trim()) return;

    if (editingId !== null) {
      // Update existing todo
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editingId
            ? { ...todo, name: task }
            : todo
        )
      );

      setEditingId(null);
    } else {
      // Add new todo
      const newTodo = {
        name: task,
        id: Date.now(),
        isDone: false,
      };

      setTodos((prev) => [...prev, newTodo]);
    }

    setTask("");
  }

  function deleteTask(id) {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setTask("");
    }
  }

  function markAsDone(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, isDone: !todo.isDone }
          : todo
      )
    );
  }

  function editTask(todo) {
    setTask(todo.name);
    setEditingId(todo.id);
  }

  return (
    <>
      <h2>Todo</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        {editingId !== null ? "Update" : "Add"}
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.isDone
                  ? "line-through"
                  : "none",
              }}
            >
              {todo.name}
            </span>

            <button onClick={() => editTask(todo)}>
              Edit
            </button>

            <button onClick={() => deleteTask(todo.id)}>
              Delete
            </button>

            <button onClick={() => markAsDone(todo.id)}>
              {todo.isDone ? "Undo" : "Done"}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
