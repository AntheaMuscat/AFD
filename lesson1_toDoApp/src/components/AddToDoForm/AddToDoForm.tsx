import React, {useState} from "react";
import type { AddTodoFormProps } from "../../types/toDo";
import styles from './AddToDoFrom.module.css'

const AddToDoForm: React.FC<AddTodoFormProps> = ({onAddTodo}) => {
   const [inputValue, setInputValue] = useState<string>(""); 
   
   const handleSubmit = (e:React.SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
      if(inputValue.trim()){
         onAddTodo(inputValue.trim());
         setInputValue("");
      }  
   }
   return (
         <form onSubmit={handleSubmit} className={styles.form}>
            <input className={styles.input} type="text" placeholder="Add a new todo" onChange={(e:React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)} />
            <button className={styles.submitButton} type="submit">Add</button>
         </form>
      )
}

export default AddToDoForm;