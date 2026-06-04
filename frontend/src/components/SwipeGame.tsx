import { useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "framer-motion";
import type { Destination } from "../types/destination";
import { DestinationCard } from "./DestinationCard";
import { ProgressBar } from "./ProgressBar";
import { ResultScreen } from "./ResultScreen";
import "./SwipeGame.css";

interface Props {
  destinations: Destination[];
}

const SWIPE_THRESHOLD = 100;

export function SwipeGame({ destinations }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState<Destination[]>([]);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-300, 0, 300], [0.4, 1, 0.4]);
  const passOpacity = useTransform(x, [-100, -30, 0], [1, 0, 0]);
  const goOpacity = useTransform(x, [0, 30, 100], [0, 0, 1]);

  const done = currentIndex >= destinations.length;

  const handleSwipe = useCallback(
    (like: boolean) => {
      if (like) {
        setLiked((prev) => [...prev, destinations[currentIndex]]);
      }
      setCurrentIndex((prev) => prev + 1);
    },
    [currentIndex, destinations]
  );

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (Math.abs(info.offset.x) > SWIPE_THRESHOLD) {
        handleSwipe(info.offset.x > 0);
      }
    },
    [handleSwipe]
  );

  const handleRestart = useCallback(() => {
    setCurrentIndex(0);
    setLiked([]);
  }, []);

  if (done) {
    return <ResultScreen liked={liked} onRestart={handleRestart} />;
  }

  return (
    <div className="swipe-game">
      <ProgressBar current={currentIndex} total={destinations.length} />

      <div className="card-container">
        <motion.div
          key={currentIndex}
          className="card-wrap"
          style={{ x, rotate, opacity }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={handleDragEnd}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div className="swipe-hint pass" style={{ opacity: passOpacity }}>
            PASO
          </motion.div>
          <motion.div className="swipe-hint go" style={{ opacity: goOpacity }}>
            ¡VAMOS!
          </motion.div>
          <DestinationCard destination={destinations[currentIndex]} />
        </motion.div>
      </div>

      <div className="actions">
        <div className="actions-wrap">
          <button className="btn btn-pass" onClick={() => handleSwipe(false)}>
            🚫
          </button>
          <div className="btn-label">Paso</div>
        </div>
        <div className="actions-wrap">
          <button className="btn btn-go" onClick={() => handleSwipe(true)}>
            ✈️
          </button>
          <div className="btn-label">¡Vamos!</div>
        </div>
      </div>

      <div className="swipe-tip">👆 Arrastra la tarjeta o usa los botones</div>
    </div>
  );
}
