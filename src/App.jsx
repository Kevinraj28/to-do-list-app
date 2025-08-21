import { useState, useEffect} from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer';
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

function App() {

  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"));
      settodos(todos)
    }
  }, [])
  
  const saveToLS = () =>{
    localStorage.setItem("todos",JSON.stringify(todos))
  }

  const toggleFinished = () => {
    setshowFinished(!showFinished)
  }
  

  const handleEdit = (e, id) => {
    let t = todos.filter(i=>i.id === id)
    settodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    settodos(newTodos)
    saveToLS()
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    settodos(newTodos)
    saveToLS()
  }

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveToLS()
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheck = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    settodos(newTodos)
    saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-[35%]">
      <h1 className='font-bold text-center text-3xl text-blue-950'>Taskify - Manage all your Tasks at one place</h1>
        <div className="addtodo my-4 flex flex-col gap-4">
          <h2 className='text-2xl font-bold text-fuchsia-950'>Add a Task</h2>
          
          <div className='flex'>
          <input onChange={handleChange} value={todo} type="text" className='w-full rounded-lg px-5 py-1 ' placeholder='Enter a Task...' />
          <button onClick={handleAdd} disabled={todo.length<=2} className='bg-violet-800 mx-2 rounded-lg hover:bg-violet-950 disabled:bg-violet-700 p-4 py-2 text-sm font-bold text-white'>Save</button>
        </div>
          </div>
        <input className='my-4 mr-5' onChange={toggleFinished} type="checkbox" checked={showFinished} />Show Finished Tasks
        <div className="h-[1px] bg-violet-950 w-3/4 mx-auto my-2"></div>

        <h2 className='text-2xl font-bold text-fuchsia-950'>Your Tasks</h2>

        <div className="todos">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item => {

            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex my-3 justify-between">
              <div className='flex gap-5'>
                <input name={item.id} onChange={handleCheck} type="checkbox" checked={item.isCompleted} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>

              <div className="buttons flex h-full">
                <button onClick={(e)=>handleEdit(e, item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDeleteForever /></button>
              </div>
            </div>
          })}
        </div>

      </div>
      <Footer/>
    </>
  )
}

export default App
