/* eslint-disable no-unused-vars */
import { useState,useEffect } from 'react'
import './App.css'
import { Button } from './components/ui/button'
import { DataTable } from './Columns-Table/DataTable'
import { columns } from './Columns-Table/columns'
import { tasks } from './tasks'
import { Form } from './Form/Form'
import { Toaster } from "@/components/ui/sonner"
import { TodoProvider } from './Provider'
function App() {

  const [data, setData] = useState([...tasks])

    const deleteTodo = (id) => {
    setData((prev) => prev.filter((t) => t.id !== id))
  }
    const addTodo = (todo)=>{
      setData((prev)=>[...prev, {...todo, id: prev.length +1}])
  }

  return (
    <>
      <Toaster />
      <TodoProvider>
      <div className="container h-full mx-auto p-20 grid h-48 grid-cols-2 place-content-stretch gap-2">
      <Form/>
      <DataTable/> 
      </div>
      </TodoProvider>
    </>

  )
}

export default App
