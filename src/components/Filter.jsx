import { useTodos } from '../context/TodoContext';

const Filter = () => {
  const { filter, setFilter } = useTodos();

  return (
    <div className="btn-group mb-4">
      <button
        className={`btn btn-outline-secondary ${filter === 'all' ? 'active' : ''}`}
        onClick={() => setFilter('all')}
      >
        Todas
      </button>
      <button
        className={`btn btn-outline-secondary ${filter === 'completed' ? 'active' : ''}`}
        onClick={() => setFilter('completed')}
      >
        Concluídas
      </button>
      <button
        className={`btn btn-outline-secondary ${filter === 'pending' ? 'active' : ''}`}
        onClick={() => setFilter('pending')}
      >
        Pendentes
      </button>
    </div>
  );
};

export default Filter;