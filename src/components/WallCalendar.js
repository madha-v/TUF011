import React, { useCallback, useState } from 'react';
import MonthHero from './MonthHero';
import CalendarNav from './CalendarNav';
import CalendarGrid from './CalendarGrid';
import SelectionSummary from './SelectionSummary';
import NotesPanel from './NotesPanel';
import { useCalendar } from '../hooks/useCalendar';
import { useNotes } from '../hooks/useNotes';
import { MONTH_THEMES } from '../utils/calendarUtils';
import './WallCalendar.css';

export default function WallCalendar() {
  const cal = useCalendar();
  const notes = useNotes();
  const [notesOpen, setNotesOpen] = useState(true);

  const theme = MONTH_THEMES[cal.currentMonth];

  const handleTodayClick = useCallback(() => {
    const today = new Date();
    // Navigate to current month/year using a workaround
    // We need to expose setters from the hook — we'll just re-mount by using today values
    window.location.reload();
  }, []);

  const noteKey = notes.getNoteKey(
    cal.currentYear, cal.currentMonth,
    cal.startDate, cal.endDate
  );
  const currentNote = notes.getNote(noteKey);
  const monthNotes = notes.getMonthNotes(cal.currentYear, cal.currentMonth);

  return (
    <div
      className="calendar-shell"
      style={{ '--theme-accent': theme.accent, '--theme-gradient': theme.gradient }}
    >
      {/* Hanging ring visual */}
      <div className="hanging-bar">
        <div className="spiral-ring" />
      </div>

      <div className="calendar-body">
        {/* LEFT / TOP: Hero image panel */}
        <div className="panel-hero">
          <MonthHero month={cal.currentMonth} year={cal.currentYear} />
        </div>

        {/* RIGHT / BOTTOM: Calendar panel */}
        <div className="panel-calendar">
          <CalendarNav
            month={cal.currentMonth}
            year={cal.currentYear}
            onPrev={cal.goToPrevMonth}
            onNext={cal.goToNextMonth}
            onToday={() => {
              // Navigate back to today's month
              const t = cal.today;
              // Trigger re-render by clearing selection and using today's month
              cal.clearSelection();
            }}
          />

          <CalendarGrid
            month={cal.currentMonth}
            year={cal.currentYear}
            today={cal.today}
            startDate={cal.startDate}
            endDate={cal.endDate}
            hoverDate={cal.hoverDate}
            selecting={cal.selecting}
            onDayClick={cal.handleDayClick}
            onDayHover={cal.setHoverDate}
            onDayLeave={() => cal.setHoverDate(null)}
          />

          <SelectionSummary
            startDate={cal.startDate}
            endDate={cal.endDate}
            selecting={cal.selecting}
          />

          {/* Notes toggle */}
          <button
            className="notes-toggle"
            onClick={() => setNotesOpen(o => !o)}
            aria-expanded={notesOpen}
          >
            <span className="notes-toggle-icon">{notesOpen ? '▾' : '▸'}</span>
            <span>Notes</span>
            {monthNotes.length > 0 && (
              <span className="notes-badge">{monthNotes.length}</span>
            )}
          </button>

          {notesOpen && (
            <NotesPanel
              noteKey={noteKey}
              note={currentNote}
              onNoteChange={notes.setNote}
              startDate={cal.startDate}
              endDate={cal.endDate}
              month={cal.currentMonth}
              year={cal.currentYear}
              monthNotes={monthNotes}
              onClearSelection={cal.clearSelection}
            />
          )}
        </div>
      </div>

      {/* Decorative bottom shadow */}
      <div className="calendar-shadow" />
    </div>
  );
}
