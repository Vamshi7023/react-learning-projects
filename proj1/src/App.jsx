import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(5);

  const add = () => {
    setCount(count + 1);
  };
  const remove = () => {
    if (count > 0) {
      setCount(count - 1);
    }  
  };

  return (
    <>
      <p>Chai aur code</p>
      <button onClick={add}>Add</button>
      <p>Counter is {count}</p>
      <button onClick={remove}>Remove</button>
      <p>Counter is {count}</p>
    </>
  );
}

export default App;
