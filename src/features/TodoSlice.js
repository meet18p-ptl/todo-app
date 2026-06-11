import { createSlice,nanoid } from "@reduxjs/toolkit";

const saveTodo=localStorage.getItem("todos")
const initialState={
    todos:saveTodo?JSON.parse(saveTodo):[{
        id:1,
        text:"Hello Meet",
        completed:false
    }]
}

export const  todoslice=createSlice({
    name:'todo',
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            const todo={
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state,action)=>{
            state.todos=state.todos.filter((todo)=>todo.id!==action.payload)
        },
       editeTodo: (state, action) => {

    const todo = state.todos.find(
        (todo) => todo.id === action.payload.id
    )

    if (todo) {
        todo.text = action.payload.text
    }
},

    togglecomplete:(state,action)=>{
            const todo=state.todos.find((todo)=>(todo.id===action.payload)
        )
        if(todo){
            todo.completed=!todo.completed;
        }
    }
    }   
})

export  const  {addTodo,removeTodo,editeTodo,togglecomplete}=todoslice.actions;
export default todoslice.reducer;
