import { useState, useCallback } from 'react';

export function useCalendar() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [selecting, setSelecting] = useState(false); // false = awaiting start, true = awaiting end

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth(m => {
      if (m === 0) { setCurrentYear(y => y - 1); return 11; }
      return m - 1;
    });
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth(m => {
      if (m === 11) { setCurrentYear(y => y + 1); return 0; }
      return m + 1;
    });
  }, []);

  const handleDayClick = useCallback((date) => {
    if (!selecting) {
      // First click: set start
      setStartDate(date);
      setEndDate(null);
      setSelecting(true);
    } else {
      // Second click: set end
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else {
        setEndDate(date);
      }
      setSelecting(false);
    }
  }, [selecting, startDate]);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setSelecting(false);
    setHoverDate(null);
  }, []);

  return {
    today,
    currentMonth, currentYear,
    startDate, endDate, hoverDate, selecting,
    setHoverDate,
    goToPrevMonth, goToNextMonth,
    handleDayClick, clearSelection,
  };
}
