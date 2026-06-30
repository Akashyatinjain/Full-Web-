import React from 'react'

export default function AddTodo() {
  return (
    <form onSubmit ={addTodoHandler} className='add-todo-form'>
        <input type="text" placeholder='Enter a todo' value={todoText} onChange={(e)=>setTodoText(e.target.value)} />
        <button type='submit'>Add Todo</button>
    </form>
    
  )
}
