import React, { useState } from 'react';

// TodoForm handles user input for creating a new task.
// It validates that the input is not empty before calling onAdd.
function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  // Shared logic for submitting a task, used by both
  // the form's submit event and the Enter keypress.
  const handleAddTask = () => {
    const trimmedText = text.trim();

    // Prevent empty (or whitespace-only) tasks from being added.
    if (trimmedText === '') return;

    onAdd(trimmedText);
    setText(''); // Clear the input after adding.
  };

  // Triggered when the form is submitted (e.g. clicking the "Add" button).
  const handleSubmit = (e) => {
    e.preventDefault(); // Stop the page from reloading.
    handleAddTask();
  };

  // Triggered on every keypress inside the input.
  // Pressing "Enter" should add the task, same as clicking "Add".
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTask();
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="submit" className="add-btn">
        Add
      </button>
    </form>
  );
}

export default TodoForm;
