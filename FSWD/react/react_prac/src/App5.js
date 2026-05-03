// Adapter for case-insensitive environments: re-export default from App.js
export { default } from './App';
import React, { useState } from "react";

function UserForm() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div>
      <h2>Enter Your Name</h2>
      <input 
        type="text" 
        value={name} 
        onChange={handleChange} 
      />
      <h3>You entered: {name}</h3>
    </div>
  );
}

export default UserForm;