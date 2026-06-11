import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { addTodo } from '../features/TodoSlice';

function Addtodo() {

  const dispatch = useDispatch();

  const [input, setInput] = useState("");

  const addTodoHandler = (e) => {

    e.preventDefault();

    dispatch(addTodo(input));

    setInput("");
  }

  return (
    <div className="mt-6" >

      <form onSubmit={addTodoHandler} >
      <div className=' flex items-center justify-center gap-3'>
         <input
       className="w-full max-w-3xl p-4 rounded-xl bg-[#1b263b] text-[#e0e1dd] placeholder:text-gray-400 outline-none border border-[#415a77] focus:border-[#778da9] transition"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Enter Your TODO'
          required
        />

        <button
         type="submit"
        className="bg-green-700 hover:bg-green-800 px-6 py-4 rounded-xl text-white font-semibold transition cursor-pointer"
         
         >
          Add
        </button>

      </div>
       

      </form>

    </div>
  )
}

export default Addtodo