import { useEffect, useState } from 'react';

export type MarketStatus = {
  isOpen: boolean;
  timeUntil: string;
};

const TIME_ZONE = 'America/New_York';
const MARKET_OPEN_MINUTES = 9 * 60 + 30; // 9:30 AM (570 minutes)
const MARKET_CLOSE_MINUTES = 16 * 60; // 4:00 PM (960 minutes)

/**
 * Custom hook to calculate the current status of the US stock market
 * (NYSE/NASDAQ) based on America/New_York time.
 * Market Hours: Monday - Friday, 9:30 AM to 4:00 PM EST/EDT.
 */
//TODO: Add support for holidays
export const useMarketStatus = () => {
  const [marketStatus, setMarketStatus] = useState<MarketStatus>({
    isOpen: false,
    timeUntil: '',
  });

  const calculateMarketStatus = () => {
    const now = new Date();

    // Use Intl.DateTimeFormat with formatToParts to safely extract EST/EDT components
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE,
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23', // 24-hour format
      weekday: 'short', // We'll map this to a number
    });

    const parts = formatter.formatToParts(now);

    // Extract values from parts
    const weekdayName = parts.find(p => p.type === 'weekday')?.value || '';
    const hours = parseInt(parts.find(p => p.type === 'hour')?.value || '0');
    const minutes = parseInt(
      parts.find(p => p.type === 'minute')?.value || '0'
    );

    // Map weekday name to number (0=Sunday, 6=Saturday)
    const weekdayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const day = weekdayMap[weekdayName] ?? 0;

    const currentTimeInMinutes = hours * 60 + minutes;
    const isWeekend = day === 0 || day === 6;

    let isOpen = false;
    let timeUntil = '';

    const formatTime = (
      totalMinutes: number,
      action: 'Opens' | 'Closes' = 'Opens'
    ): string => {
      const totalHours = Math.floor(totalMinutes / 60);
      const remainingMinutes = totalMinutes % 60;

      if (totalHours > 24) {
        const days = Math.floor(totalHours / 24);
        const remainingHours = totalHours % 24;
        return `${action} in ${days}d ${remainingHours}h`;
      }
      return `${action} in ${totalHours}h ${remainingMinutes}min`;
    };

    if (isWeekend) {
      // Weekend - calculate time until Monday 9:30 AM
      isOpen = false;
      const daysUntilMonday = day === 0 ? 1 : 2; // Sunday = 1, Saturday = 2

      const minutesUntilMidnight = 24 * 60 - currentTimeInMinutes;
      const fullDaysInMinutes = (daysUntilMonday - 1) * 24 * 60;
      const totalMinutesUntilOpen =
        minutesUntilMidnight + fullDaysInMinutes + MARKET_OPEN_MINUTES;

      timeUntil = formatTime(totalMinutesUntilOpen);
    } else if (
      currentTimeInMinutes >= MARKET_OPEN_MINUTES &&
      currentTimeInMinutes < MARKET_CLOSE_MINUTES
    ) {
      // Market is open
      isOpen = true;
      const minutesUntilClose = MARKET_CLOSE_MINUTES - currentTimeInMinutes;
      const hoursUntilClose = Math.floor(minutesUntilClose / 60);
      const minutesRemaining = minutesUntilClose % 60;
      timeUntil = `Closes in ${hoursUntilClose}h ${minutesRemaining}min`;
    } else {
      // Market is closed (before open or after close on weekday)
      isOpen = false;

      if (currentTimeInMinutes < MARKET_OPEN_MINUTES) {
        // Before market opens today
        timeUntil = formatTime(MARKET_OPEN_MINUTES - currentTimeInMinutes);
      } else {
        // After market closes - calculate until next trading day
        const isFriday = day === 5;
        const daysUntilOpen = isFriday ? 3 : 1; // Friday→Monday = 3, other = 1

        const minutesUntilMidnight = 24 * 60 - currentTimeInMinutes;
        const fullDaysInMinutes = (daysUntilOpen - 1) * 24 * 60;
        const totalMinutesUntilOpen =
          minutesUntilMidnight + fullDaysInMinutes + MARKET_OPEN_MINUTES;

        timeUntil = formatTime(totalMinutesUntilOpen);
      }
    }

    return { isOpen, timeUntil };
  };

  useEffect(() => {
    setMarketStatus(calculateMarketStatus());

    // Update every 15 seconds
    const interval = setInterval(() => {
      setMarketStatus(calculateMarketStatus());
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return marketStatus;
};
