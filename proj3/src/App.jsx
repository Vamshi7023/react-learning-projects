import "./App.css";
import { useState } from "react";

function App() {
  const [color, setColor] = useState("green");

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-end gap-4 pb-6"
      style={{ backgroundColor: color }}
    >
      <h1 className="text-white text-xl absolute top-4 left-4">
        The BG Changer
      </h1>

      <div className="flex gap-4 bg-white py-3 px-2 rounded-2xl flex-wrap ">
        <button
          onClick={() => setColor("red")}
          style={{backgroundColor:'red'}}
          className="px-4 py-2 rounded bg-black text-white"
        >
          red
        </button>

        <button
          onClick={() => setColor("green")}
          style={{backgroundColor:'green'}}
          className="px-4 py-2 rounded bg-black text-white"
        >
          green
        </button>
      </div>
    </div>
  );
}

export default App;
