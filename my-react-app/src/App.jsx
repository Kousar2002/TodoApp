import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Todo from "./ToDoList/Todo.jsx"
import Main from "./ToDoList/Main.jsx"
function App() {
  // const [count, setCount] = useState(0
  return (
    <>
      <div style={{padding:0,margin:0}}>
         {/* <Todo/> */}
        <Main/>
      </div>
      

    </>
  )
}

export default App
