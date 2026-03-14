import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";

import TodoItems from "./components/TodoItems";

function App() {
  const todoItemss = [
    {
      name:"Go to school",
      dueDate:"26/3/2026",
    },
    {
      name:"Buy Ghee",
      dueDate:"26/3/2026",
    },
    {
      name:"Trip",
      dueDate:"26/3/2026",
    }
  ]

  const[todoItems,setTodoItems] =useState(todoItemss)


  const handleNewItem =(itemName ,itemDueDate)=>{
    console.log(`New Item Added: ${itemName} Date: ${itemDueDate}`);
    setTodoItems((prevItems)=>[
      ...prevItems,{name:itemName ,dueDate:itemDueDate}
    ])
  }

  const handleDeleteItem=(todoItemName)=>{
    console.log(`Item Deleted: ${todoItemName}`);
    setTodoItems((prevItems)=> prevItems.filter((item) => item.name !== todoItemName))
    
  };
  return (
    <>
     <AppName/>
    <AddTodo onNewItem={handleNewItem}/>
    <TodoItems todoItems ={todoItems} onDeleteClick={handleDeleteItem}/>

    </>
  );
}

export default App;
