import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const firstRow = "ABCDEFGHIJKLM".split("");
  const secondRow = "NOPQRSTUVWXYZ".split("");

  const handleClick = (letter) => {
    setText((prev) => prev + letter);
  };

  const handleBackspace = () => {
    setText((prev) => prev.slice(0, -1));
  };

  return (
    <div className="container">
      <h1>Alphabet Buttons</h1>
      <p>Click letters (or use your keyboard) to build text.</p>

      <div className="output">
        {text || "Your text will appear here..."}
      </div>

      <button className="backspace" onClick={handleBackspace}>
        Backspace
      </button>

      <div className="keyboard">
        <div className="row">
          {firstRow.map((letter) => (
            <button
              key={letter}
              className="key"
              onClick={() => handleClick(letter)}
            >
              {letter}
            </button>
          ))}
        </div>

        <div className="row">
          {secondRow.map((letter) => (
            <button
              key={letter}
              className="key"
              onClick={() => handleClick(letter)}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;