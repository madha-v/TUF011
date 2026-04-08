import React from 'react';
import {
  DAYS_SHORT, getDaysInMonth, getFirstDayOfMonth,
  isSameDay, isBetween, formatDate, HOLIDAYS, getHolidayKey, MONTH_THEMES
} from '../utils/calendarUtils';
import './CalendarGrid.css';

export default function CalendarGrid({
  month, year, today,
  startDate, endDate, hoverDate, selecting,
  onDayClick, onDayHover, onDayLeave,
}) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const theme = MONTH_THEMES[month];

  const effectiveEnd = selecting && hoverDate ? hoverDate : endDate;

  const cells = [];
  // Empty leading cells
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="cal-cell empty" />);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const isToday = isSameDay(date, today);
    const isStart = isSameDay(date, startDate);
    const isEnd = isSameDay(date, effectiveEnd);
    const isInRange = isBetween(date, startDate, effectiveEnd);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const holiday = HOLIDAYS[getHolidayKey(date)];
    const isHover = isSameDay(date, hoverDate);

    let classes = 'cal-cell';
    if (isToday) classes += ' is-today';
    if (isStart) classes += ' is-start';
    if (isEnd && endDate) classes += ' is-end';
    if (isInRange) classes += ' in-range';
    if (isWeekend) classes += ' is-weekend';
    if (holiday) classes += ' has-holiday';
    if (isHover && selecting) classes += ' is-hover';
    if (selecting && !endDate) classes += ' selecting-mode';

    cells.push(
      <div
        key={d}
        className={classes}
        onClick={() => onDayClick(date)}
        onMouseEnter={() => onDayHover(date)}
        onMouseLeave={onDayLeave}
        title={holiday || (isToday ? 'Today' : formatDate(date))}
        style={{ '--accent': theme.accent }}
      >
        <span className="day-num">{d}</span>
        {isToday && <span className="today-dot" />}
        {holiday && <span className="holiday-dot" title={holiday} />}
        {(isStart || (isEnd && endDate)) && (
          <span className="range-label">
            {isStart ? 'Start' : 'End'}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="calendar-grid-wrap">
      <div className="day-headers">
        {DAYS_SHORT.map(d => (
          <div key={d} className={`day-header ${d === 'Sun' || d === 'Sat' ? 'weekend' : ''}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="calendar-grid">
        {cells}
      </div>
      {selecting && (
        <div className="selection-hint">
          <span>Click a date to set the end of your range</span>
        </div>
      )}
    </div>
  );
}
