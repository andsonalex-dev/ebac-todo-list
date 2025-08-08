import useInput from '../hooks/useInput';
import { useTodos } from '../context/TodoContext';

const TodoForm = () => {
  const { addTodo } = useTodos();
  const { value, onChange, reset } = useInput();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      addTodo(value);
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 d-flex gap-2">
      <input
        className="form-control"
        value={value}
        onChange={onChange}
        placeholder="Nova tarefa..."
      />
      <button type="submit" className="btn btn-primary">
        Adicionar
      </button>
    </form>
  );
};
export default TodoForm;