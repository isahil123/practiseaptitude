import { useState, useEffect, useRef } from "react";

export function useTimer(initialSeconds, onExpire) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          onExpire && onExpire();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const start = () => {
    setSeconds(initialSeconds);
    setRunning(true);
  };
  const stop = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };
  const reset = (s) => {
    stop();
    setSeconds(s ?? initialSeconds);
  };

  return { seconds, running, start, stop, reset };
}
