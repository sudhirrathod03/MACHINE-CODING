import style from "./todo.module.css";
import { useState } from "react";
export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  function addTask() {
    const newTodo = {
      name: task,
      id: Date.now(),
      isDone: false,
    };
    setTodos((todos) => [...todos, newTodo]);
    setTask("");
  }

  function deleteTask(idx) {
    setTodos((todos) => {
      return todos.filter((todo) => todo.id !== idx);
    });
    console.log(todos);
  }

  function markAsDone(idx) {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === idx ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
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
      <button onClick={addTask}>Add</button>

      <ul>
        {todos?.map((todo) => (
          <li key={todo.id}>
            {" "}
            {todo.name}{" "}
            <button onClick={() => deleteTask(todo.id)}>Delete</button>{" "}
          </li>
        ))}
      </ul>
    </>
  );
}
