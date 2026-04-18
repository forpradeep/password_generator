import React, { useState, useCallback, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

// closure
function makeGenerator() {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const nums  = "0123456789";
  const chars = "!@#$%^&*()-_=+[]{}";

  return function(length, useNums, useChars) {
    let pool = upper + lower;
    if (useNums) pool += nums;
    if (useChars) pool += chars;

    let password = "";
    for (let i = 0; i < length; i++) {
      password += pool[Math.floor(Math.random() * pool.length)];
    }
    return password;
  };
}

const generatePassword = makeGenerator();

// reusable callback
function handleChange(setter, transform) {
  return function(e) {
    setter(transform(e));
  };
}

function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(10);
  const [numberChanged, setnumberChanged] = useState(false);
  const [charChanged, setcharChanged] = useState(false);

  const onGenerate = useCallback(() => {
    const pwd = generatePassword(length, numberChanged, charChanged);
    setPassword(pwd);
  }, [length, numberChanged, charChanged]);

  // 🔥 auto generate
  useEffect(() => {
    onGenerate();
  }, [onGenerate]);

  return (
    <div id="root">
      <h1>Password</h1>
      <p className="output">{password}</p>

      <div className="second">

        <div>
          <label>Length: {length}</label>
          <input
            type="range"
            min={5}
            max={50}
            value={length}
            onChange={handleChange(setLength, (e) => Number(e.target.value))}
          />
        </div>

        <div>
          <input
            type="checkbox"
            checked={numberChanged}
            onChange={handleChange(setnumberChanged, (e) => e.target.checked)}
          />
          <label>Include Numbers</label>
        </div>

        <div>
          <input
            type="checkbox"
            checked={charChanged}
            onChange={handleChange(setcharChanged, (e) => e.target.checked)}
          />
          <label>Include Symbols</label>
        </div>

        <button onClick={onGenerate}>Generate</button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<PasswordGenerator />);