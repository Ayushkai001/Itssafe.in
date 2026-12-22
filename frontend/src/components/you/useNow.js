import { useEffect, useState } from 'react';

/** The current time, updated as each minute turns over, so on-screen clocks match the visitor's own. */
export function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    let interval = 0;
    const tick = () => setNow(Date.now());
    // Wait for the next whole minute, then tick once a minute.
    const first = window.setTimeout(() => {
      tick();
      interval = window.setInterval(tick, 60000);
    }, 60000 - (Date.now() % 60000) + 50);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, []);
  return now;
}

/** "15:40": the 24-hour time the Warble AI app uses. */
export const hhmm = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
