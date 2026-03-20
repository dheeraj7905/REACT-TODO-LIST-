// why used the usestate now in this >

import { useState } from "react";
import {v4 as uuid} from "uuid";

export default function TodoList() {
    const [todos, setTodos] = useState([{task :"sample-task", id:uuid(),isDone:false}]);

    const [newTodo,setNewTodo]=useState("");
    
     let addNewTask=()=>{
        console.log("addNewTask called");
        // setTodos([...todos,{task:newTodo,id:uuid()}]);
        setTodos((prevTodos)=>{
            return [...prevTodos,{task:newTodo,id:uuid(),isDone:false}];
        });
        // empty string will the add
        setNewTodo("");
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
            return prevTodos.filter((todo)=>todo.id!=id);
        });
    };
    // yah pure element ko update kar dega
    let upperCaseAll=()=>{
        setTodos( (prevTodos)=>{
            return prevTodos.map((todo)=>{
                return {...todo,task:todo.task.toUpperCase()};
            });
        });
    };
    

    // yah sirf task ko update karega
    let upperCaseOne = (id) => {
    setTodos((prevTodos) => {
        return prevTodos.map((todo) => {
            if (todo.id === id) {
                return { ...todo, task: todo.task.toUpperCase() };
            } else {
                return todo;
            }
        });
    });
};

let marksAsDone=(id)=>{
    setTodos((prevTodos)=>{
        return prevTodos.map((todo)=>{
            if(todo.id===id){
                return {...todo,isDone:true};
            }
            return todo;
        });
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
       <span style={todo.isDone ? { textDecoration:"line-through"}: {}}> {todo.task} </span> 
       <button onClick={()=>deleteTodo(todo.id)}>Delete</button>

       <button onClick={()=>upperCaseOne(todo.id)}>UpperCase</button>
       <button onClick={()=>marksAsDone(todo.id)}>Mark as Done</button>

        </li>
  ))}
</ul>
<button onClick={upperCaseAll}>UpperCase All</button>

        
        
    </div>
);
}