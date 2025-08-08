import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filter from './components/Filter';
import { TodoProvider } from './context/TodoContext';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <TodoProvider>
      <div className="container py-5">
        <h1 className="mb-4">Lista de Tarefas</h1>
        <TodoForm />
        <Filter />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;