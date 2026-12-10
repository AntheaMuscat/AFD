import React from "react";
import styles from './TodoFooter.module.css';
import type { Todo } from "../../types/toDo";



const TodoFooter: React.FC = ({todos}) => {
    return (
        <footer>
           <div className={styles.footer}>
               <div className ={styles.counters}>
                  <div className={styles.counter}>
                     <p>Total Todos: {todos.length}</p>
                  </div>
                  <div className={styles.counter}>
                     <p>Active Todos: {todos.filter}</p>
                  </div>
                  <div className={styles.counter}>
                     <p>Completed Todos: {}</p>
                  </div>
               </div>

           </div>
        </footer>
    );
}

export default TodoFooter;