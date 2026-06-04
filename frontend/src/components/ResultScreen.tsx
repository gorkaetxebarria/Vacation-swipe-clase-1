import type { Destination } from "../types/destination";
import "./ResultScreen.css";

interface Props {
  liked: Destination[];
  onRestart: () => void;
}

export function ResultScreen({ liked, onRestart }: Props) {
  if (liked.length === 0) {
    return (
      <div className="result">
        <div className="result-emoji">🏠🍿</div>
        <div className="result-title">¡Te quedas en casa!</div>
        <div className="result-sub">
          Ningún destino te convenció... ¡Netflix y mantita!
        </div>
        <button className="restart-btn" onClick={onRestart}>
          🔄 Jugar de nuevo
        </button>
      </div>
    );
  }

  const pick = liked[Math.floor(Math.random() * liked.length)];

  return (
    <div className="result">
      <div className="result-emoji">{pick.emoji}</div>
      <div className="result-title">¡Te vas a {pick.name}!</div>
      <div className="result-sub">"{pick.tagline}"</div>
      <div className="result-fact">📌 {pick.funFact}</div>
      <br />
      <button className="restart-btn" onClick={onRestart}>
        🔄 Jugar de nuevo
      </button>
    </div>
  );
}
