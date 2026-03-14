import TodoItem from "./TodoItem";
const TodoItems = ({ todoItems , onDeleteItem }) => {
  return (
    <>
      {todoItems.map((item , name) => (
        <TodoItem key={name} todoName={item.name} todoDate={item.dueDate} onDeleteItem={onDeleteItem}/>
      ))}
    </>
  );
};

export default TodoItems;
