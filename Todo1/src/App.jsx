import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  const todoItemss = [
    {
      todoName: "Buy Milk",
      dueDate: "4/10/2026",
    },
    {
      todoName: "Go to college",
      dueDate: "4/10/2026",
    },
    {
      todoName: "Go to gym",
      dueDate: "4/10/2026",
    },
  ];
  const [todoItems, setTodoItems] = useState(todoItemss);

  const handleNewItem = (itemName, itemDueDate) => {
    console.log(`New item Added: ${itemName} Date: ${itemDueDate}`);
    const newTodoItem = [
      ...todoItems,
      { todoName: itemName, dueDate: itemDueDate },
    ];
    setTodoItems(newTodoItem);
  };

  const handleDeleteItem = (todoItemName) => {
    const newTodoItems = todoItems.filter((item) => item.todoName !== todoItemName);
    setTodoItems(newTodoItems);
    console.log(`Item Deleted: ${todoItemName}`);
  };

  return (
    <>
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      {todoItems.length === 0 && <WelcomeMessage />}
      <TodoItems todoItem={todoItems} onDeleteClick={handleDeleteItem} />
    </>
  );
}

export default App;
