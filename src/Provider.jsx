import { createContext, useContext, useState } from "react"
import { tasks } from "./tasks"
import { toast } from "sonner"

const TodoContext = createContext()

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([...tasks])
  const [editingTask, setEditingTask] = useState(null)

  const addTodo = (task) => {
    setTodos(prev => [...prev, { id: todos.length+1, ...task }])
    setEditingTask(null) // Reset editing state after adding
    toast.success("Task added successfully!")
  }

  const updateTodo = (task) => {
    setTodos(prev =>
      prev.map(t => (t.id === task.id ? task : t))
    )
    toast.success("Task edited successfully!")

  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
    toast.success("Task deleted successfully!")

  }

  const startEditing = (task) => setEditingTask(task)
  const stopEditing = () => setEditingTask(null)

  return (
    <TodoContext.Provider
      value={{
        data:todos,
        addTodo,
        updateTodo,
        deleteTodo,
        editingTask,
        startEditing,
        stopEditing,
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}

export const useTodos = () => useContext(TodoContext)
