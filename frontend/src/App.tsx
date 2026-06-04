import { useEffect, useState } from "react";
import { fetchDestinations } from "./api/destinations";
import { SwipeGame } from "./components/SwipeGame";
import type { Destination } from "./types/destination";
import "./App.css";

export default function App() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDestinations()
      .then(setDestinations)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <header>
        <h1>✈️ Vacation Swipe</h1>
        <p>¿A dónde te vas de vacaciones? ¡Desliza para descubrirlo!</p>
      </header>

      <main>
        {loading && <p className="status-msg">Cargando destinos...</p>}
        {error && <p className="status-msg error">Error: {error}</p>}
        {!loading && !error && <SwipeGame destinations={destinations} />}
      </main>
    </>
  );
}
