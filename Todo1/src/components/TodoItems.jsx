import TodoItem from "./TodoItem";

const TodoItems = ({ todoItem, onDeleteClick }) => {
  return (
    <>
      {todoItem.map((item ,name) => (
        <TodoItem key={name} todoName={item.todoName} todoDate={item.dueDate} onDeleteClick={onDeleteClick}/>
      ))}
    </>
  );
};

export default TodoItems;
