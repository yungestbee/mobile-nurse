// src/App.js
import React from "react";
import "./App.css";
import { database, ref, set } from "./firebase";

function App() {
  const sendMoveCommand = (direction) => {
    set(ref(database, "command"), direction);
  };

  const toggleBuzzer = (state) => {
    set(ref(database, "buzzer"), state);
  };

  return (
    <div className="App">
      <h1>🧑‍⚕️ Mobile Nurse Dashboard</h1>

      <div className="controls">
        <h2>Movement Controls</h2>
        <div className="buttons">
          <div className="forward">
            <button onClick={() => sendMoveCommand("forward")}>
              ⬆ Forward
            </button>
          </div>
          <div className="sides">
            <button onClick={() => sendMoveCommand("left")} className="left">
              ⬅ Left
            </button>
            <button onClick={() => sendMoveCommand("right")} className="right">
              Right ➡{" "}
            </button>
          </div>
          <div className="backward">
            <button onClick={() => sendMoveCommand("backward")}>
              ⬇ Backward
            </button>{" "}
          </div>
          <div className="stop">
            <button onClick={() => sendMoveCommand("stop")}>⏹ Stop</button>
          </div>
        </div>
      </div>
      <div>
        <h2>Buzzer</h2>
        <div className="control">
          <button onClick={() => toggleBuzzer(true)}>🔔 ON</button>
          <button onClick={() => toggleBuzzer(false)}>🔕 OFF</button>
        </div>
      </div>
    </div>
  );
}

export default App;
