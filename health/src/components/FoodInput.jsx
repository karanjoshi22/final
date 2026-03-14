const FoodInput = ({ handleKeyDown, handleOnChange }) => {
  return (
    <div>
      <input
        className="inp"
        type="text"
        placeholder="Enter Food Item Here"
        onKeyDown={handleKeyDown}
        onChange={handleOnChange}
      />
    </div>
  );
};

export default FoodInput;
