const TodoItem = ({todoName ,todoDate ,onDeleteItem }) => {
    // let todoName = " Go to school"
    // let todoDate ="12/3/2026"
  return (
       <div className="container text-center">
        <div className="row align-items-start">
          <div className="col-6"> {todoName}</div>
          <div className="col-4">{todoDate}</div>
          <div className="col-2"><button className="btn btn-danger" onClick={()=> onDeleteItem(todoName)}>Delete</button></div>
        </div>
      </div>
  )
}

export default TodoItem  
