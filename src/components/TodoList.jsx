import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';
import { useMemo } from 'react';

const TodoList = () => {
  const { todos, toggleTodo, removeTodo, filter } = useTodos();

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'completed':
        return todos.filter((t) => t.completed);
      case 'pending':
        return todos.filter((t) => !t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <ul className="list-group">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onRemove={removeTodo}
        />
      ))}
    </ul>
  );
};

export default TodoList;