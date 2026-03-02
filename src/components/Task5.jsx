// ### **Exercise 5: Form State Management**
// **Task:**
// Create a registration form with fields for:
// - Name
// - Email
// - Password
// Display the form data in real-time below the form as the user types.

import { useState } from "react";

function Task5() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleNameChange = (e) => {
    setUsername(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-4xl font-bold text-blue-600 m-5">
        Registration form:
      </h1>
      <form className="flex flex-col justify-center">
        <input
          type="text"
          name="name"
          className="border p-2"
          onChange={handleNameChange}
        />
        <label
          htmlFor="name"
          className="text-2xl text-amber-900 font-bold text-left pl-10"
        >
          Name
        </label>
        <input
          type="email"
          name="email"
          className="border p-2"
          onChange={handleEmailChange}
        />
        <label
          htmlFor="email"
          className="text-2xl text-amber-900 font-bold text-left pl-10"
        >
          Email
        </label>
        <input
          type="password"
          name="password"
          className="border p-2"
          onChange={handlePasswordChange}
        />
        <label
          htmlFor="password"
          className="text-2xl text-amber-900 font-bold text-left pl-10"
        >
          Password
        </label>
        <button className="border bg-green-200 p-3 mt-3 mb-5 text-2xl text-red-900 font-bold w-1/6">
          Reset
        </button>
        <div className="m-5 text-left">
          <p className="text-2xl">You entered:</p>
          <p>Name: {username}</p>
          <p>Email: {email}</p>
          <p>Password {password}</p>
        </div>
      </form>

      <hr className="border w-full" />
    </div>
  );
}

export default Task5;
