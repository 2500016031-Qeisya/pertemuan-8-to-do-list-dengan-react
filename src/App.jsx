import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Belajar React", done: true },
    { id: 2, text: "Mengerjakan praktikum", done: false },
    { id: 3, text: "Membaca modul", done: false },
  ]);

  const [filter, setFilter] = useState("semua");

  // Tambah tugas
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  // Hapus tugas
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Mengubah status tugas
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  // Menghitung tugas selesai
  const doneCount = todos.filter((todo) => todo.done).length;

  // Filter daftar tugas
  const filteredTodos = todos.filter((todo) => {
    if (filter === "aktif") return !todo.done;
    if (filter === "selesai") return todo.done;
    return true;
  });

  return (
    <div className="app-container">
      <div className="todo-card">
        <header className="todo-header">
          <p className="subtitle">MY DAILY PLANNER</p>
          <h1>To-Do List</h1>
          <p>Dear future me, good luck.</p>
        </header>

        <div className="todo-stats">
          <div className="stat-box">
            <h2>{todos.length}</h2>
            <p>Total Tugas</p>
          </div>

          <div className="stat-box">
            <h2>{doneCount}</h2>
            <p>Tugas Selesai</p>
          </div>
        </div>

        <TodoForm onAddTodo={addTodo} />

        <div className="list-heading">
          <h3>Daftar Kegiatan</h3>
          <span>
            {doneCount}/{todos.length} selesai
          </span>
        </div>

        <div className="filter-buttons">
          <button
            className={filter === "semua" ? "active" : ""}
            onClick={() => setFilter("semua")}
          >
            Semua
          </button>

          <button
            className={filter === "aktif" ? "active" : ""}
            onClick={() => setFilter("aktif")}
          >
            Aktif
          </button>

          <button
            className={filter === "selesai" ? "active" : ""}
            onClick={() => setFilter("selesai")}
          >
            Selesai
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {todos.length > 0 && (
          <p className="footer-message">You did it! Now go touch some grass.</p>
        )}
      </div>
    </div>
  );
}

export default App;
