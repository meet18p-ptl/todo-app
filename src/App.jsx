import Addtodo from "./componets/Addtodo"
import Todos from "./componets/Todos"
import { useSelector } from "react-redux"
import { useEffect } from "react"

function App() {

  const todos = useSelector((state) => state.todo.todos);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  return (
    <div className="min-h-screen bg-[#0d1b2a]">

      <p className="bg-[#778da9] text-[#e0e1dd] p-5 text-center font-sans text-4xl font-bold shadow-md">
        Todo List
      </p>

      <div className="max-w-6xl mx-auto px-4">

        <Addtodo />
        <Todos />

      </div>

    </div>
  )
}

export default App