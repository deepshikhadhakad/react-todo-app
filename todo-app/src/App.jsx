import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';

const STORAGE_KEY = 'react-todo-app-tasks';

function App() {
  // Initialize state by reading from localStorage right away.
  // This avoids a "flash" of an empty list before useEffect runs.
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(STORAGE_KEY);
      return savedTodos ? JSON.parse(savedTodos) : [];
    } catch (error) {
      console.error('Failed to parse saved todos:', error);
      return [];
    }
  });

  // Whenever the todos array changes, save it to localStorage
  // so tasks persist across page refreshes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // Add a new task to the top of the list.
  // (Empty-text validation already happens inside TodoForm.)
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Simple unique id based on timestamp
      text,
      completed: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  // Flip the completed status of a task by id.
  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Remove a task by id.
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // Update a task's text after editing.
  const editTodo = (id, newText) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // Derived counts for the summary footer.
  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="app-title">To-Do List</h1>

        <TodoForm onAdd={addTodo} />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {/* Only show the summary bar if there are tasks */}
        {totalCount > 0 && (
          <div className="todo-summary">
            <span>
              Total: <strong>{totalCount}</strong>
            </span>
            <span>
              Completed: <strong>{completedCount}</strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
