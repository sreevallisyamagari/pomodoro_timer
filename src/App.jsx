import './App.css';
import { useEffect, useState } from "react";

const ACTIVITIES = [
  { key: "work", label: "Work 🍅" },
  { key: "break", label: "Break ☕" },
  { key: "play", label: "Play 🎮" },
  { key: "eat", label: "Eat 🍽️" },
];

function App() {
  const [activity, setActivity] = useState("");
  const [inputMinutes, setInputMinutes] = useState("");
  const [time, setTime] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  

  useEffect(() => {
    let timer;

    if (isRunning && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    if (time === 0) {
      setIsRunning(false);
      alert("Time's up! 🎉");
    }

    return () => clearInterval(timer);
  }, [isRunning, time]);

  const startTimer = () => {
    if (!activity || !inputMinutes) {
      alert("Please choose activity and time");
      return;
    }

    setTime(inputMinutes * 60);
    setIsRunning(true);
  };

  const resetTimer = () => {
  setIsRunning(false);
  setTime(null);
  setActivity("");
  setInputMinutes("");
};

  const getMinutesBlockColor = () => {
        // blue
  return "#374151";                     // gray
};


  const minutes = time !== null
    ? String(Math.floor(time / 60)).padStart(2, "0")
    : "00";

  const seconds = time !== null
    ? String(time % 60).padStart(2, "0")
    : "00";

  return (
    <div className="container">
      <h1>Pomodoro Timer</h1>

      {/* Activity Selection */}
      <div style={{ marginBottom: "15px" }}>
        {ACTIVITIES.map((act) => (
          <button
            key={act.key}
            onClick={() => setActivity(act.label)}
            style={{
              margin: "5px",
              background: activity === act.label ? "#22c55e" : "#374151",
              color: "white",
            }}
          >
            {act.label}
          </button>
        ))}
      </div>

      {/* Minutes Selecting Block */}
<div
  style={{
    backgroundColor: getMinutesBlockColor(),
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "15px",
    transition: "0.3s ease",
  }}
>
  <input
    type="number"
    placeholder="Enter minutes"
    value={inputMinutes}
    onChange={(e) => setInputMinutes(e.target.value)}
    style={{
      padding: "10px",
      width: "100%",
      borderRadius: "8px",
      border: "none",
      outline: "none",
    }}
  />
</div>


      {/* Timer Display */}
      <h3>{activity || "Select an activity"}</h3>
      <div className="timer">
        {minutes}:{seconds}
      </div>

      {/* Controls */}
      <button className="start" onClick={startTimer}>
        Start
      </button>

      <button className="reset" onClick={resetTimer}>
        Reset
      </button>
    </div>
  );
}

export default App;
