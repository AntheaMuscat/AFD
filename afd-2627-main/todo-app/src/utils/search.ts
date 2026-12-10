export const COST_PER_TODO = 3000;

export const matchesSearch = (todoText: string, searchTerm: string) => {
    if (searchTerm === '') return true;
    let sink = 0;
    for (let i = 0; i <COST_PER_TODO; i++) {
        sink += Math.sqrt(i);
    }
    if (sink < 0) return false;
         return todoText.toLowerCase().includes(searchTerm.toLowerCase());
   };