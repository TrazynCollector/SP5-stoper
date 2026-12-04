import { useState,useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import "bootstrap/dist/css/bootstrap.min.css";

const STORAGE_KEY = "stopwatch";

function App() {
  const [seconds, setSeconds] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const data = JSON.parse(saved);
      console.log(
        `Przywrócono: ${data.seconds} s, okrążeń: ${data.laps.length}`
      );
      return data.seconds;
    }

    return 0;
  });
  const [laps, setLaps] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved).laps : [];
  });

  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const saveData = (newSeconds, newLaps) => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        seconds: newSeconds,
        laps: newLaps,
      })
    );
  };

  const start = () => {
    setRunning(true);
  };

  const stop = () => {
    setRunning(false);
    saveData(seconds, laps);
    console.log("Zapisano stoper");
  };

  const addLap = () => {
    const newLaps = [...laps, seconds];

    setLaps(newLaps);
    saveData(seconds, newLaps);
    console.log("Zapisano okrążenie");
  };

  const reset = () => {
    setRunning(false);
    setSeconds(0);
    setLaps([]);

    saveData(0, []);
    console.log("Zresetowano stoper");
  };

  const clearMemory = () => {
    localStorage.removeItem(STORAGE_KEY);

    setRunning(false);
    setSeconds(0);
    setLaps([]);

    console.log("Pamięć wyczyszczona");
  };

  return (
    <div className="container mt-4">
      <div className="card p-3" style={{ maxWidth: "500px" }}>
        <h2 className="h5">Stoper</h2>

        <h1 className="display-5">
          {seconds} <small className="fs-4">s</small>
        </h1>

        <div className="btn-group mb-3">
          <button
            className="btn btn-success"
            onClick={start}
            disabled={running}
          >
            Start
          </button>

          <button
            className="btn btn-danger"
            onClick={stop}
            disabled={!running}
          >
            Stop
          </button>

          <button className="btn btn-secondary" onClick={reset}>
            Reset
          </button>

          <button
            className="btn btn-info text-white"
            onClick={addLap}
            disabled={!running}
          >
            Okrążenie
          </button>
        </div>

        <div>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={clearMemory}
          >
            Wyczyść pamięć
          </button>
        </div>

        <div className="mt-3">
          {laps.map((lap, index) => (
            <div className="form-control mb-2" key={index}>
              {index + 1}. {lap} s
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

