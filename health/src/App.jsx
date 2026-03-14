import "./App.css";
import AppName from "./components/AppName";
import ErrorMessage from "./components/ErrorMessage";
import FoodItems from "./components/FoodItems";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";
import { useState } from "react";

function App() {
  // const foodItems = [];
  const foodItemss = ["Dal", "Paneer", "Salad", "Pulses", "Soya"];

  // let textStateArr = useState();
  // let textStateVal = textStateArr[0];
  // let setTextState = textStateArr[1];

  let textStateArr = useState();
  let textToShow = textStateArr[0];
  let setTextToShow = textStateArr[1];

  // let textToShow = "Food Item Enterd By Users";

  // const [textToShow,setTextToShow] =useState("Food Item Enterd By Users")

  console.log(`Current value of textState: ${textToShow}`);

  const handleOnChange = (event) => {
    setTextToShow(event.target.value);
  };

  const [foodItems, setFoodItems] = useState(foodItemss);

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      console.log(event.target.value);
      const newFoodItem = event.target.value.trim();
      console.log("Food value entered is " + newFoodItem);
      let newItems = [...foodItems, newFoodItem];
      setFoodItems(newItems);
      event.target.value = "";
    }
  };

  const handleDeleteItem = (name) => {
    console.log(`Item Deletd ${name}`);
    const newFoodItems = foodItems.filter((item) => item !== name);
    setFoodItems(newFoodItems);
  };

  return (
    <>
      <Container>
        <AppName />
        {`Total Food: ${foodItems.length}`}
        <FoodInput
          handleKeyDown={handleKeyDown}
          handleOnChange={handleOnChange}
        />
        <p>{textToShow}</p>
        <ErrorMessage item={foodItems} />
        <FoodItems item={foodItems} onDeleteItem={handleDeleteItem} />
      </Container>
    </>
  );
}

export default App;
