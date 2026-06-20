import React from 'react';
import TodoItem from './TodoItem.jsx';

// TodoList renders the collection of tasks.
// It delegates rendering of each task to the TodoItem component
// and simply passes the handler functions down.
function TodoList({ todos, onToggle, onDelete, onEdit }) {
  // Show a friendly empty state when there are no tasks yet.
  if (todos.length === 0) {
    return <p className="empty-state">No tasks yet. Add one above! 📝</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default TodoList;
