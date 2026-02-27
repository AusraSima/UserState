// ### **Exercise 2: Toggle Button**
// **Task:**
// Create a `Toggle` component with a button that:
// - Toggles between "ON" and "OFF" states when clicked.
// - Changes the background color (e.g., green for "ON" and red for "OFF").

import { useState } from "react";

function Task2() {
  const [toggling, setToggling] = useState(false);

  const changeToggle = () => {
    setToggling((prev) => !prev);
  };

  return (
    <div className="flex  flex-col justify-center">
      <div className="flex justify-center">
        <div>
          <button
            className={
              toggling
                ? "border bg-red-600 text-4xl font-bold m-10 p-4"
                : "border bg-green-600 text-4xl font-bold m-10 p-4"
            }
            onClick={changeToggle}
          >
            Toggle {toggling ? "OFF" : "ON"}
          </button>
        </div>
      </div>
      <div>
        <hr className="border w-full" />
      </div>
    </div>
  );
}

export default Task2;
