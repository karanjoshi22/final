import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";

import TodoItems from "./components/TodoItems";

function App() {
  const todoItemss = [
    {
      name: " Go to school",
      dueDate: "12/3/2026",
    },

    {
      name: " Go to gym",
      dueDate: "13/3/2026",
    },
    {
      name: " Buy Samosa",
      dueDate: "15/3/2026",
    },
  ];

  const [todoItems, setTodoItems] = useState(todoItemss);

  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New Item Added: ${itemName} Date: ${itemDueDate}`);
    const newTodoItems = [
      ...todoItems,
      {
        name: itemName,
        dueDate: itemDueDate,
      },
    ];
    setTodoItems(newTodoItems);
  };

  const handleDeleteItem = (todoItemName) => {
    console.log(`Item Deleted: ${todoItemName}`);
    const newTodoItems = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItems(newTodoItems);
  };

  return (
    <>
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      <h4>Total Tasks:{todoItems.length}</h4>
      <TodoItems todoItems={todoItems} onDeleteItem={handleDeleteItem} />
    </>
  );
}

export default App;
