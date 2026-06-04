import type { Destination } from "../types/destination";
import "./DestinationCard.css";

interface Props {
  destination: Destination;
}

export function DestinationCard({ destination }: Props) {
  return (
    <div className="card">
      <div className="card-emoji">{destination.emoji}</div>
      <div className="card-name">{destination.name}</div>
      <div className="card-tagline">"{destination.tagline}"</div>
      <div className="card-badges">
        <span className="badge badge-climate">{destination.climate}</span>
        <span className="badge badge-vibe">{destination.vibe}</span>
      </div>
      <div className="card-funfact">
        <span>📌 Dato curioso:</span> {destination.funFact}
      </div>
    </div>
  );
}
