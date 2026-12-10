import React, { useState } from 'react';
import type {TodoItemProps} from '../../types/toDo';
 import styles from './toDoItem.module.css'
const TodoItem: React.FC<TodoItemProps> = ({todo, onDelete, onToggleComplete, onUpdate}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    return(
        <div className={styles.todoItem}>
            <input type="checkbox" checked={todo.completed} onChange={() => {onToggleComplete(todo.id)}}/>
            {isEditing ? (
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            onUpdate(todo.id, editText);
                            setIsEditing(false);
                        } else if (e.key === 'Escape') {
                            setEditText(todo.text);
                            setIsEditing(false);
                        }
                    }}
                />
            ) : (
                <span className={todo.completed ? styles.completed : ''} onDoubleClick={() => setIsEditing(true)}>{todo.text}</span>
            )}
            <button className={styles.deleteButton} onClick={() => onDelete(todo.id)}>Delete</button>
        </div>
    )
}; 
export default TodoItem;