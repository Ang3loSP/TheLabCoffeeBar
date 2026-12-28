import { useEffect, useState } from 'react';

export interface SastStatus {
  isOpen: boolean;
  statusText: string;
  clockText: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function computeSastStatus(): SastStatus {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Johannesburg',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const day = WEEKDAY_MAP[weekdayStr] ?? 1;
  const hour = Number(hourStr) % 24;
  const minute = Number(minStr);
  const mins = hour * 60 + minute;

  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  const clockText = `SAST ${hh}:${mm}`;

  let isOpen = false;
  let statusText = '';

  if (day >= 1 && day <= 5) {
    if (mins >= 450 && mins < 960) {
      isOpen = true;
      statusText = 'Open Now • Closes 16:00';
    } else if (mins < 450) {
      statusText = 'Closed • Opens Today 07:30';
    } else {
      statusText =
        day === 5 ? 'Closed • Opens Sat 07:30' : 'Closed • Opens Tomorrow 07:30';
    }
  } else if (day === 6) {
    if (mins >= 450 && mins < 840) {
      isOpen = true;
      statusText = 'Open Now • Closes 14:00';
    } else if (mins < 450) {
      statusText = 'Closed • Opens Today 07:30';
    } else {
      statusText = 'Closed • Opens Mon 07:30';
    }
  } else {
    statusText = 'Closed Today • Opens Mon 07:30';
  }

  return { isOpen, statusText, clockText };
}

export function useSastStatus(): SastStatus {
  const [status, setStatus] = useState<SastStatus>(() => computeSastStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(computeSastStatus());
    }, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
