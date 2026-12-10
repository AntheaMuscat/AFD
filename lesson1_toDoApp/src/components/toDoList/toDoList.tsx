import React from 'react';
import type {TodoListProps} from '../../types/toDo';
import TodoItem from '../toDoItem/toDoItem';

const TodoList: React.FC<TodoListProps> = ({todos, onDeleteTodo, onToggleComplete, onUpdate}) => {
      return (
         <div>
            {
               todos.length == 0 ? (<p>No Todos yet</p>) : 
               (
                  todos.map((todo) => (
                     <TodoItem key={todo.id} todo={todo} onDelete={onDeleteTodo} onToggleComplete={onToggleComplete} onUpdate={onUpdate}/>
                  ))
               )
            }
         </div>
      )
}

export default TodoList;