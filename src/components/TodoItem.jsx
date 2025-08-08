import { memo } from 'react';

const TodoItem = memo(({ todo, onToggle, onRemove }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div className="form-check">
        <input
          type="checkbox"
          className="form-check-input me-2"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <label
          className={"form-check-label" + (todo.completed ? " text-decoration-line-through" : '')}
        >
          {todo.text}
        </label>
      </div>
      <button className="btn btn-danger btn-sm" onClick={() => onRemove(todo.id)}>
        Remover
      </button>
    </li>
  );
});

export default TodoItem;