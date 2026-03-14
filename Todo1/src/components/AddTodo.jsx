import { useState } from "react";

const AddTodo = ({onNewItem}) => {
  const [todoName, setTodoName] =useState("")
  const [dueDate, setDueDate] =useState("")

  const handleNameChange = (event)=>{
    setTodoName(event.target.value)
  }
  const handleDateChange = (event)=>{
    setDueDate(event.target.value)
  }
  
  const handleButtonClicked = ()=>{
    onNewItem(todoName , dueDate)
    setTodoName("")
    setDueDate("")
  }
  return (
    <div className="container text-center">
      <div className="row align-items-start">
        <div className="col-6">
          <input type="text" placeholder="Enter Todo Here" value={todoName} onChange={handleNameChange}/>
        </div>
        <div className="col-4">
          <input type="date" value={dueDate} onChange={handleDateChange}/>
        </div>
        <div className="col-2">
          <button className="btn btn-success" onClick={handleButtonClicked}>Add</button>
             {/* <button className="btn btn-success" onClick={() => onNewItem("a" , "b")}>Add</button> */}
        </div>
      </div>
    </div>
  );
};

export default AddTodo;
