import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);
  //   it returns two thing
  //   variable and a function

  const handleClick = () => {
    setCount(count + 1);
    console.log("Count:", count);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <>
      <h2 className="text-2xl">Button Clicked {count} times</h2>
      <button
        onClick={handleClick}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Increment
      </button>
      <button
        onClick={handleDecrement}
        type="button"
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Decrement
      </button>
    </>
  );
};

export default MyButton;