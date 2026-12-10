export interface Todo{
    id : number;
    text : string;
    completed : boolean;
}

export type FilterType = 'all' | 'active' | 'completed';
 
export interface TodoItemProps{
    todo: Todo;
    onDelete: (id : number ) => void; // a function that takes a id as an input and returns void
    onToggleComplete?: (id: number) => void;
    onUpdate?: (id: number, newText: string) => void;
}
 
export interface TodoListProps{
    todos : Todo [];
    onDeleteTodo : (id : number) => void;
    onToggleComplete?: (id: number) => void;
    onUpdate?: (id: number, newText: string) => void;
}

export interface FilterButtonsProps {
    activeFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
}
 
export interface AddTodoFormProps{
    onAddTodo : (text : string) => void;
}

export interface TodoFooterProps {
    todos: Todo[];
}