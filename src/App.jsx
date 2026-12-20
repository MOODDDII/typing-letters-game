import { useState, useEffect } from "react";

const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function getRandomLetter(time = 3000) {
  const randomIndex = Math.floor(Math.random() * alpha.length);
  return { letter: alpha[randomIndex], time, id: crypto.randomUUID() };
}

function App() {
  const [round, setRound] = useState(null);

  useEffect(() => {
    if (!round) return;

    const timer = setTimeout(() => {
      setRound(null);
    }, round.time);

    const handleKey = (event) => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);

      if (event.key.toUpperCase() === round.letter) {
        clearTimeout(timer);
        setRound(getRandomLetter(Math.max(700, round.time - 150)));
      } else {
        setRound(null);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [round]);

  return (
    <div className="game">
      {round === null ? (
        <div className="start-screen">
          <button onClick={() => setRound(getRandomLetter())}>
            Start Game
          </button>
          <p>Press the correct letter as it appears!</p>
        </div>
      ) : (
        <div key={round.id} className="letter-display">
          <h1>{round.letter}</h1>

          <div
            className="timer-bar"
            style={{ "--duration": `${round.time}ms` }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
