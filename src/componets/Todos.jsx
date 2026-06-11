import { useSelector, useDispatch } from "react-redux"
import { removeTodo, editeTodo, togglecomplete } from "../features/TodoSlice";
import { useState } from "react";
import { motion } from "framer-motion"

function Todos() {

  const [editId, setEditId] = useState(null)
  const [editedText, setEditedText] = useState(null)

  const dispatch = useDispatch()

  const todos = useSelector((state) => state.todo.todos);

  const handleSave = (todo) => {

    dispatch(editeTodo({
      id: todo.id,
      text: editedText
    }))

    setEditId(null)
    setEditedText("")
  }

  const handleEdit = (todo) => {

    setEditId(todo.id)
    setEditedText(todo.text)
  }

  return (

    <div className="bg-[#415a77] p-4 mt-4 max-w-5xl mx-auto rounded-lg shadow-lg">

      {todos.map((todo) => (

        <motion.li
          drag
          whileDrag={{ scale: 1.05 }}
          className="bg-[#1b263b] mb-4 px-5 py-4 rounded-xl flex items-center justify-between shadow-md hover:scale-[1.01] transition-all duration-200 list-none cursor-grab"
          key={todo.id}
        >

          {editId == todo.id ? (

            <>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(togglecomplete(todo.id))}
                className="w-5 h-5 accent-green-500"
              />

              <input
                type="text"
                className="flex-1 p-2 rounded-md outline-none text-white bg-[#415a77]"
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
              />

              <button
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white font-medium"
                onClick={() => handleSave(todo)}
              >
                Save
              </button>
            </>

          ) : (

            <>
              <div className="flex items-center gap-4">

                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(togglecomplete(todo.id))}
                  className="w-5 h-5 accent-green-500 cursor-pointer"
                />

                <p
                  className={`text-lg ${
                    todo.completed
                      ? "line-through text-red-400"
                      : "text-[#e0e1dd]"
                  }`}
                >
                  {todo.text}
                </p>

              </div>

              <div className="flex items-center gap-3">

                <button
                  className="bg-[#e36414] hover:bg-[#fb8500] px-4 py-2 rounded-md text-white font-medium transition"
                  onClick={() => handleEdit(todo)}
                >
                  Edit
                </button>

                <button
                  className="bg-[#c1121f] hover:bg-red-700 px-4 py-2 rounded-md text-white font-medium transition"
                  onClick={() => dispatch(removeTodo(todo.id))}
                >
                  Remove
                </button>

              </div>
            </>
          )}

        </motion.li>

      ))}   

    </div>
  )
}

export default Todos