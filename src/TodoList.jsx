import { useState } from "react";
import {v4 as uuid} from "uuid";

export default function TodoList() {
    const [todos, setTodos] = useState([{task :"sample-task", id:uuid()}]);
    const [newTodo,setNewTodo]=useState("");
     let addNewTask=()=>{
        console.log("addNewTask called");
        // setTodos([...todos,{task:newTodo,id:uuid()}]);
        setTodos((prevTodos)=>{
            return [...prevTodos,{task:newTodo,id:uuid()}];
        });
        setNewTodo(" ");
    //   const [moves, setMoves] = useState({
    //     blue: 0,
    //     red: 0,
    //     yellow: 0,B
    //     green: 0
    //   });
     }
     let updateTodoValue=(e)=>{
        setNewTodo(e.target.value);
        // console.log("updateTodoValue called");
        // console.log(e.target.value);
     };
     let deleteTodo=(id)=>{
        setTodos((prevTodos)=>{
            return prevTodos.filter((todo)=>todo.id!==id);
        });
    };

return (
    <div>
        <input placeholder="add the task" value={newTodo} onChange={updateTodoValue}></input>
        <br></br>
        <button onClick={addNewTask}>Add Task</button>
        <br/>
        <br/>
        <br/>
        <hr/>
        <h4>tasks Todo</h4>
       <ul>
  {todos.map((todo) => (
    <li key={todo.id}>
       <span> {todo.task} </span> 
       <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
        </li>
  ))}
</ul>

        
        
    </div>
);
}