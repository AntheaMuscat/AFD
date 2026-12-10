import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {Expense, newExpense, RequestStatus} from '../../types';

interface ExpenseState {
  items: Expense[];
  status: RequestStatus;
  error: string | null;
}

const initialState: ExpenseState = {
  items: [],
  status: 'idle',
  error: null,
};


const expensesSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add cases for async thunks here if needed
  }
});

export default expensesSlice.reducer;