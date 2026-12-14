import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (name.trim() !== "") {
      setMessage("Welcome, " + name + "!");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Submit</button>

      <h3>{message}</h3>
    </div>
  );
}

export default Form;