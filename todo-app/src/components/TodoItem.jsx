import React, { useState } from 'react';

// TodoItem renders a single task row.
// It supports: toggling completion, deleting, and inline editing.
function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  // Switch the row into "edit mode" and pre-fill the input
  // with the task's current text.
  const startEditing = () => {
    setEditText(todo.text);
    setIsEditing(true);
  };

  // Save the edited text, but only if it isn't empty.
  // If the user cleared the input, we just cancel the edit
  // instead of saving a blank task.
  const saveEdit = () => {
    const trimmedText = editText.trim();
    if (trimmedText === '') {
      setIsEditing(false);
      return;
    }
    onEdit(todo.id, trimmedText);
    setIsEditing(false);
  };

  // Allow pressing Enter to save, and Escape to cancel editing.
  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveEdit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(todo.text);
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Checkbox toggles the completed state */}
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        // Edit mode: show an input field instead of plain text
        <input
          type="text"
          className="todo-edit-input"
          value={editText}
          autoFocus
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleEditKeyDown}
          onBlur={saveEdit} // Save automatically if focus is lost
        />
      ) : (
        // View mode: show task text, double-click to edit
        <span className="todo-text" onDoubleClick={startEditing}>
          {todo.text}
        </span>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <button
            className="icon-btn edit-btn"
            onClick={startEditing}
            aria-label="Edit task"
            title="Edit"
          >
            ✏️
          </button>
        )}
        <button
          className="icon-btn delete-btn"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete task"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
