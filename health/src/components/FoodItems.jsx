import { useState } from "react";

import Item from "./Item";
const FoodItems = ({ item, onDeleteItem }) => {

  
  let [activeItems, setActiveItems] = useState([]);

  let onBuyItem = (item) => {
    console.log(`${item} being bought`)    
    let newItems = [...activeItems, item];
    setActiveItems(newItems);
  };

  return (
    <ul className="list-group">
      {item.map((item, name) => (
        <Item
          key={name}
          items={item}
          handleDeleteItem={onDeleteItem}
          handleBuyItem={() => onBuyItem(item)}
          bought={activeItems.includes(item)}
        />
      ))}
    </ul>
  );
};

export default FoodItems;
