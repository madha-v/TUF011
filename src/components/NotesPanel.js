import React, { useState, useEffect } from 'react';
import { formatShort, formatDate, MONTHS } from '../utils/calendarUtils';
import './NotesPanel.css';

export default function NotesPanel({
  noteKey, note, onNoteChange,
  startDate, endDate, month, year,
  monthNotes, onClearSelection,
}) {
  const [localNote, setLocalNote] = useState(note);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLocalNote(note);
    setSaved(false);
  }, [note, noteKey]);

  const handleChange = (e) => {
    setLocalNote(e.target.value);
    setSaved(false);
    onNoteChange(noteKey, e.target.value);
    setSaved(true);
  };

  const contextLabel = () => {
    if (startDate && endDate) {
      return `${formatShort(startDate)} → ${formatShort(endDate)}`;
    }
    if (startDate) return formatDate(startDate);
    return `${MONTHS[month]} ${year}`;
  };

  const contextType = () => {
    if (startDate && endDate) return 'Date Range';
    if (startDate) return 'Day Note';
    return 'Monthly Memo';
  };

  return (
    <div className="notes-panel">
      <div className="notes-header">
        <div className="notes-meta">
          <span className="notes-type">{contextType()}</span>
          <span className="notes-context">{contextLabel()}</span>
        </div>
        <div className="notes-actions">
          {saved && <span className="saved-badge">✓ Saved</span>}
          {(startDate) && (
            <button className="clear-btn" onClick={onClearSelection} title="Clear selection">
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      <div className="notes-paper">
        <div className="paper-lines" aria-hidden="true">
          {[...Array(8)].map((_, i) => <div key={i} className="paper-line" />)}
        </div>
        <textarea
          className="notes-textarea"
          value={localNote}
          onChange={handleChange}
          placeholder={`Write a note for ${contextLabel()}…`}
          spellCheck
          maxLength={500}
        />
      </div>

      <div className="char-count">{localNote.length} / 500</div>

      {monthNotes.length > 0 && (
        <div className="month-notes-list">
          <div className="month-notes-title">
            <span className="mn-icon">📋</span> All notes this month
          </div>
          <div className="month-notes-items">
            {monthNotes.slice(0, 5).map(({ key, text }) => (
              <div key={key} className="mn-item">
                <span className="mn-key">{parseKeyLabel(key)}</span>
                <span className="mn-text">{text.slice(0, 60)}{text.length > 60 ? '…' : ''}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function parseKeyLabel(key) {
  if (key.startsWith('day-')) {
    const parts = key.replace('day-','').split('-');
    const d = new Date(+parts[0], +parts[1], +parts[2]);
    return formatShort(d);
  }
  if (key.startsWith('range-')) {
    const parts = key.replace('range-','').split('-');
    const s = new Date(+parts[0], +parts[1], +parts[2]);
    const e = new Date(+parts[3], +parts[4], +parts[5]);
    return `${formatShort(s)}–${formatShort(e)}`;
  }
  return 'Monthly';
}
