const Item = ({ items,bought, handleDeleteItem , handleBuyItem }) => {
  return (
    <li className={`list-group-item ${bought && "active"}`} >
      {items}
      <button className="btn btn-info" onClick={() => handleDeleteItem(items)}>
        Delete
      </button>
      <button className="btn btn-success" onClick={() => handleBuyItem(items)}>Buy</button>
    </li>
  );
};

export default Item;
