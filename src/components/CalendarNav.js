import React from 'react';
import { MONTHS } from '../utils/calendarUtils';
import './CalendarNav.css';

export default function CalendarNav({ month, year, onPrev, onNext, onToday }) {
  return (
    <div className="cal-nav">
      <button className="nav-btn" onClick={onPrev} aria-label="Previous month">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <div className="nav-center">
        <span className="nav-month">{MONTHS[month]}</span>
        <span className="nav-year">{year}</span>
      </div>

      <div className="nav-right">
        <button className="today-btn" onClick={onToday}>Today</button>
        <button className="nav-btn" onClick={onNext} aria-label="Next month">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
