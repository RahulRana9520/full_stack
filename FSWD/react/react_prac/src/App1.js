import React from "react";

// Functional component
function Greeting(props) {
  return <h2>Hello, {props.name}!</h2>;
}

// Main component
function App() {
  return (
    <div>
      <Greeting name="Rahul" />
    </div>
  );
}

export default App;