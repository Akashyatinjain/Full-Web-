import {createSlice,nanoid} from '@reduxjs/toolkit';

const initialState ={
    todos:[{
        id:1,
        text:'Learn Redux Toolkit'
    }]
}

export const todoSlice = createSlice({
    name:'Akash',
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            const newTodo = {
                id:nanoid(),
                text:action.payload,
            }
            state.todos.push(newTodo)
        },
        removeTodo:(state,action)=>{
            const id = action.payload;
            state.todos = state.todos.filter(todo => todo.id !== id)   
        },
    }
});

export const {addTodo,removeTodo} = todoSlice.actions;

export default todoSlice.reducer;