// ### **Exercise 3: Dynamic Input Field**
// **Task:**
// Create a component with an input field that:
// - Updates a displayed text (e.g., "Hello, [name]!") in real-time as the user types.

import { useState } from "react";

function Task3() {
  const [entered, setEntered] = useState("");

  return (
    <div className="flex flex-col justify-center">
      <label className="font-bold text-3xl text-green-600">
        <input
          type="text"
          className="border m-10 p-4 text-2xl"
          onChange={(e) => {
            setEntered(() => e.target.value);
          }}
        />
        You entered: {entered}
      </label>
      <hr className="border w-full" />
    </div>
  );
}

export default Task3;
