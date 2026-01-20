import { useEffect, useState } from "react";

const App = () => {
  const [time, setTime] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);

  useEffect(() => {
    let interval: number | undefined;

    if (running) {
      interval = window.setInterval(() => {
        setTime(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [running]);

  const reset = () => {
    setTime(0);
    setRunning(false);
  };

  return (
    <div className="container">
      <h1>Stopur</h1>
      <h2>{time} sekunder</h2>

      <div className="buttons">
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Stop</button>
        <button onClick={reset}>Nulstil</button>
      </div>
    </div>
  );
};

export default App;