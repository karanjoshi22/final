import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems , onDeleteClick }) => {
  return (
    <>
      {todoItems.map((item ,name) => (
        <TodoItem key={name} todoName={item.name} todoDate={item.dueDate} onDeleteClick={onDeleteClick} />
      ))}
    </>
  );
};

export default TodoItems;
