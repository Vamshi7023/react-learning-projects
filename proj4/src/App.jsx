import { useCallback, useEffect, useState, useRef } from "react";

function App() {
  const [length, setLength] = useState(6);
  const [number, isNumberAllowed] = useState(false);
  const [character, ischaracterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let no = "1234567890";
    let char = "!@#$%^&*()-_=+[]{}|;:,.<>?/`~";

    if (number) str += no;
    if (character) str += char;
    for (let i = 1; i <= length; i++) {
      let chat = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(chat);
    }
    setPassword(pass);
  }, [length, number, character, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, number, character, passwordGenerator]);
  return (
    <>
      <div>
        <h1>Password Generator</h1>
      </div>
      <div>
        <input type="text" value={password} ref={passwordRef} />
        <button>copy to clipboard</button>
      </div>
      <div>
        <input
          type="range"
          min={6}
          max={18}
          value={length}
          onChange={(e) => {
            setLength(e.target.value);
          }}
        />
        <label htmlFor="">Length:{length}</label>
      </div>
      <div>
        <label htmlFor="">character</label>
        <input
          type="checkbox"
          checked={character}
          onChange={() => {
            ischaracterAllowed((prev) => !prev);
          }}
        />
      </div>
      <div>
        <label htmlFor="">Number</label>
        <input
          type="checkbox"
          name=""
          id=""
          checked={number}
          onChange={() => {
            isNumberAllowed((prev) => !prev);
          }}
        />
      </div>
    </>
  );
}

export default App;
