import React, { useState } from "react";
import "./App.css";

const App = () => {
  // Étape 2 : State initial
  const [todos, setTodos] = useState([
    { id: 1, text: "Apprendre React", completed: false },
    { id: 2, text: "Comprendre Redux", completed: false },
  ]);

  // Étape 3 : input state
  const [inputValue, setInputValue] = useState("");

  // Étape 3 : Ajouter une tâche (immutabilité)
  const handleAddTodo = (e) => {
    e.preventDefault();

    if (inputValue.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // Étape 4 : Supprimer une tâche (immutabilité avec filter)
  const handleDelete = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  // Étape 4 : Barrer une tâche (immutabilité avec map)
  const handleToggle = (id) => {
    const newTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
      <h1>Ma Todo List (React Local)</h1>

      {/* Étape 3 : Formulaire d'ajout */}
      <form
        onSubmit={handleAddTodo}
        style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ajouter une tâche..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>
          Ajouter
        </button>
      </form>

      {/* Étape 4 : Affichage de la liste */}
      <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
              padding: "10px",
              background: "#f9f9f9",
              border: "1px solid #ddd",
              gap: "10px",
            }}
          >
            <span
              onClick={() => handleToggle(todo.id)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
                flex: 1,
              }}
              title="Cliquer pour marquer comme terminée"
            >
              {todo.text}
            </span>

            <button
              type="button"
              onClick={() => handleDelete(todo.id)}
              style={{ color: "red" }}
              aria-label={`Supprimer ${todo.text}`}
              title="Supprimer"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;