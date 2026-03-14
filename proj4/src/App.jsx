import { useCallback, useEffect, useState, useRef } from "react";

function App() {
  const [length, setLength] = useState(6);
  const [number, setNumberAllowed] = useState(false);
  const [character, setCharacterAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const passwordRef = useRef(null);

  // Generate Password
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const characters = "!@#$%^&*()-_=+[]{}|;:,.<>?/`~";

    if (number) str += numbers;
    if (character) str += characters;

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(randomIndex);
    }

    setPassword(pass);
  }, [length, number, character]);

  // Run generator automatically
  useEffect(() => {
    passwordGenerator();
  }, [length,number,character,passwordGenerator]);

  // Copy Function
  const copyPassword = () => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    navigator.clipboard.writeText(password);
    alert("Password Copied!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-[400px]">
        <h1 className="text-2xl font-bold text-center mb-4">
          Password Generator
        </h1>

        {/* Password Display */}
        <div className="flex mb-4">
          <input
            type="text"
            value={password}
            ref={passwordRef}
            readOnly
            className="w-full px-3 py-2 rounded-l-lg bg-gray-700 outline-none"
          />
          <button
            onClick={copyPassword}
            className="bg-blue-600 px-4 rounded-r-lg hover:bg-blue-700 transition"
          >
            Copy
          </button>
        </div>

        {/* Length Slider */}
        <div className="mb-4">
          <label className="block mb-1">Length: {length}</label>
          <input
            type="range"
            min={6}
            max={18}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full cursor-pointer"
          />
        </div>

        {/* Options */}
        <div className="flex justify-between">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={character}
              onChange={() => setCharacterAllowed((prev) => !prev)}
            />
            Special Characters
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={number}
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            Numbers
          </label>
        </div>
      </div>
    </div>
  );
}

export default App;