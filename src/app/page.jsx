'use client'
import { useEffect, useState, useRef} from "react"
import { loadTodos, saveTodos } from "@/features/todos/lib/storage"

export default function Home(){
  
  const [input, setInput] = useState("")
  const [todos,setTodos] = useState([])
  let deleting = useRef(false)

  useEffect(()=>{
    setTodos(loadTodos())
  },[])

  function handelSubmit(e){
    e.preventDefault()
    if(!input.trim()) return

    const nextTodos =  [...todos, input]
    setTodos(nextTodos)
    saveTodos(nextTodos)
    setInput("")
  }
  function handelDelet(indexRemove){
    if (deleting.current) return 
    
    deleting.current = true

    setTimeout(()=>{
      setTodos(prev=> {
        const updated = prev.filter((_,index) => index !== indexRemove)

        saveTodos(updated)
        return updated
      })
      
      deleting.current = false 
    },3000)
    

  }

  return(
    <div className="main-container" >
      <div className="container">
        <h1>To do list</h1> 
        <form action="" className="form-container">
          <input 
            type="text" 
            name="todos" 
            placeholder="Write here..." 
            className="todoInput" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            type="submit" 
            value="Submit" 
            className="add-btn"
            onClick={handelSubmit}>+</button>
        </form>
        <section className="todoListContainer">
            {todos.map((todo,index) => (
              <article key={index} className="todoItems">
                <input type="checkbox" name="done" className="checkbox" onChange={() => handelDelet(index)} />
                <p className="text">{todo}</p>
              </article>
            ))}
        </section>
        
        
      </div>
    </div>
  )
}
