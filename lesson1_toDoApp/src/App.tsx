import React, {useState} from 'react';
import AddToDoForm from './components/AddToDoForm/AddToDoForm';
 import type {FilterType, Todo} from './types/toDo';
 import TodoList from './components/toDoList/toDoList';
import FilterButtons from './components/FilterButtons/FilterButtons';
import styles from './App.module.css';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, completed: !todo.completed} : todo
    ));
  }

  const updateTodo = (id: number, newText: string) => {
    setTodos(todos.map(todo => (todo.id === id ? { ...todo, text: newText } : todo)));
};

  const filteredTodos = todos.filter((todo) => {
    return filter === 'active'
      ? !todo.completed
      : filter === 'completed'
        ? todo.completed
        : true;
  });

    return (
        <div className={styles.app}>
            <h1 className={styles.title}>My To Do App</h1>
            <AddToDoForm onAddTodo={addTodo} />
            <FilterButtons activeFilter={filter} onFilterChange={setFilter} />
            <TodoList todos={filteredTodos} onDeleteTodo={deleteTodo} onToggleComplete={toggleTodo} onUpdate={updateTodo} />
            <div className={styles.footer}>
              <p>Total Todos: {todos.length}</p>
            </div>
        </div>
    )
} //FC - Functional Component
 
export default TodoApp;