import React from 'react';
import { formatDate, formatShort } from '../utils/calendarUtils';
import './SelectionSummary.css';

export default function SelectionSummary({ startDate, endDate, selecting }) {
  if (!startDate) {
    return (
      <div className="sel-summary empty">
        <span className="sel-hint">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1"/>
            <path d="M7 4v4M7 9.5v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          Click any date to start selecting a range
        </span>
      </div>
    );
  }

  const days = startDate && endDate
    ? Math.round(Math.abs(endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
    : null;

  return (
    <div className="sel-summary active">
      <div className="sel-row">
        <div className="sel-point start">
          <span className="sel-label">From</span>
          <span className="sel-date">{formatShort(startDate)}</span>
        </div>
        {endDate ? (
          <>
            <div className="sel-arrow">→</div>
            <div className="sel-point end">
              <span className="sel-label">To</span>
              <span className="sel-date">{formatShort(endDate)}</span>
            </div>
            <div className="sel-duration">
              <span className="sel-days">{days}</span>
              <span className="sel-days-label">days</span>
            </div>
          </>
        ) : (
          <div className="sel-pending">
            <span className="sel-arrow">→</span>
            <span className="sel-waiting">select end date</span>
          </div>
        )}
      </div>
    </div>
  );
}
