import { useCallback, useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [length, setLength] = useState(6);
  const [number, isNumberAllowed] = useState(false);
  const [character, ischaracterAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    const pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let no = "1234567890";
    let char = "!@#$%^&*()-_=+[]{}|;:,.<>?/`~";

    if (isNumberAllowed) str += no;
    if (ischaracterAllowed) str += char;
    for (let i = 0; i < length; i++) {
      let chat = Math.random() * str.length + 1;
      pass += str.charAt(chat);
    }
    setPassword(pass);
  }, [length, number, character, password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, number, character, passwordGenerator]);
  return <>
    <div></div>
  </>;
}

export default App;
