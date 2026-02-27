// ### **Exercise 1: Basic Counter**
// **Task:**
// Create a `Counter` component that:
// - Displays a number starting at `0`.
// - Increases the count by 1 when a "Increment" button is clicked.
// - Decreases the count by 1 when a "Decrement" button is clicked.

import { useState } from "react";

function Task1() {
  const [count, setCount] = useState(0);

  const increese = () => {
    setCount((count) => ++count);
  };

  const decreese = () => {
    setCount((count) => --count);
  };

  return (
    <div className="flex  flex-col justify-center">
      <p className="text-3xl">COUNT: {count}</p>
      <div className="flex justify-center">
        <div>
          <button
            className="border bg-amber-300 text-4xl m-10 p-4"
            onClick={increese}
          >
            Increment
          </button>
        </div>
        <div>
          <button
            className="border bg-blue-300 text-4xl m-10 p-4"
            onClick={decreese}
          >
            Decrement
          </button>
        </div>
      </div>
      <div>
        <hr className="border w-full" />
      </div>
    </div>
  );
}

export default Task1;
