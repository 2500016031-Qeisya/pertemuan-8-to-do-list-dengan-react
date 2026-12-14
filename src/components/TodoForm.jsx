import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [inputText, setInputText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputText.trim() === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    onAddTodo(inputText.trim());
    setInputText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Tulis tugas baru..."
      />

      <button type="submit">+ Tambah</button>
    </form>
  );
}

export default TodoForm;
