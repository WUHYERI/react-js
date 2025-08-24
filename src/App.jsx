// main App
import { useState } from 'react';

import TodoInput from './demo/components/TodoInput';
import TodoList from './demo/components/TodoList';
import { todayKey } from './demo/utils.js';

export default function App() {
  const [todos, setTodos] = useState([]);
  const today = todayKey();

  function addTodo(text) {
    const newTodo = { id: Date.now(), text, done: false };
    setTodos([...todos, newTodo]);
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return (
    <main>
      <h1>React-js template</h1>
      <p>{today}</p>
      <TodoInput onAdd={addTodo} />
      <TodoList items={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </main>
  );
}
