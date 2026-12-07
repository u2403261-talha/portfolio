import { useEffect, useState } from 'react';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatNow() {
  const now = new Date();
  const rawHours = now.getHours();
  const meridiem = rawHours >= 12 ? 'pm' : 'am';
  const hours = rawHours % 12 || 12;
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const time = `${hours}:${minutes}${meridiem}`;
  const date = `${now.getDate()} ${MONTHS[now.getMonth()]}, ${now.getFullYear()}`;
  return { time, date };
}

export function useLocalClock() {
  const [clock, setClock] = useState<{ time: string; date: string }>(() => formatNow());

  useEffect(() => {
    const syncClock = () => {
      const next = formatNow();
      setClock((prev) =>
        prev.time === next.time && prev.date === next.date ? prev : next
      );
    };

    syncClock();
    const interval = window.setInterval(syncClock, 5000);
    return () => window.clearInterval(interval);
  }, []);

  return clock;
}
