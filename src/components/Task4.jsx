// ### **Exercise 4: Show/Hide Content**
// **Task:**
// Build a component with a "Show/Hide" button that:
// - Toggles the visibility of a paragraph (`<p>`).
// - Displays "Content is hidden" when the content is hidden.

// **Hints:**
// - Use a boolean state to manage visibility.

import { useState } from "react";

function Task4() {
  const [visibility, setVisibility] = useState(true);

  const changeVisibility = () => {
    setVisibility((prev) => !prev);
  };

  return (
    <div className="flex flex-col justify-center">
      <p 
      onChange={(e) => {
            setVisibility(() => e.target.value);
          }}
      className={visibility ?
        "text-2xl mt-10" : "hidden"}>
        Button togles the visibility of a paragraph
      </p>
      <button
        onClick={changeVisibility}
        className="border m-10 p-4 bg-amber-700 text-4xl font-bold text-yellow-200"
      >
        {visibility ? "Show/Hide" : "Content is hidden"}
      </button>

      <hr className="border w-full" />
    </div>
  );
}

export default Task4;
