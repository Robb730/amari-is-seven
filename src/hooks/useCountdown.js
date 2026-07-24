import { useEffect, useState } from "react";

function getTimeLeft(targetDate) {
  const total = targetDate.getTime() - Date.now();
  const clamped = Math.max(total, 0);

  return {
    total: clamped,
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

// Ticks once a second until the target date, then reports "arrived".
export function useCountdown(dateISO) {
  const [timeLeft, setTimeLeft] = useState(() =>
    getTimeLeft(new Date(dateISO))
  );

  useEffect(() => {
    const target = new Date(dateISO);
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);
    return () => clearInterval(interval);
  }, [dateISO]);

  return { ...timeLeft, hasArrived: timeLeft.total <= 0 };
}
