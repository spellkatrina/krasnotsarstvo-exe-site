import { useEffect, useState } from 'react';
import { dayMs, firstLetter } from '../data/winterLetters';

// Recalculate on resume as mobile browsers can suspend a tab across midnight.
export function useWinterDay() {
  const [day, setDay] = useState(-1);
  useEffect(() => {
    let timer: number;
    function refresh() {
      window.clearTimeout(timer);
      const now = Date.now();
      const elapsed = Math.floor((now - firstLetter) / dayMs);
      setDay(elapsed);
      timer = window.setTimeout(refresh, firstLetter + (elapsed + 1) * dayMs - now);
    }
    refresh();
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return day;
}
