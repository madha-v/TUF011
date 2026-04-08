import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'wall-calendar-notes';

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveNotes(notes) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes)); } catch {}
}

export function useNotes() {
  const [notes, setNotes] = useState(loadNotes);
  const [activeNoteKey, setActiveNoteKey] = useState(null);

  useEffect(() => { saveNotes(notes); }, [notes]);

  const getNoteKey = useCallback((year, month, startDate, endDate) => {
    if (startDate && endDate) {
      return `range-${startDate.getFullYear()}-${startDate.getMonth()}-${startDate.getDate()}-${endDate.getFullYear()}-${endDate.getMonth()}-${endDate.getDate()}`;
    }
    if (startDate) {
      return `day-${startDate.getFullYear()}-${startDate.getMonth()}-${startDate.getDate()}`;
    }
    return `month-${year}-${month}`;
  }, []);

  const getNote = useCallback((key) => notes[key] || '', [notes]);

  const setNote = useCallback((key, text) => {
    setNotes(prev => ({ ...prev, [key]: text }));
  }, []);

  const deleteNote = useCallback((key) => {
    setNotes(prev => {
      const n = { ...prev };
      delete n[key];
      return n;
    });
  }, []);

  const getMonthNotes = useCallback((year, month) => {
    const prefix = `day-${year}-${month}-`;
    const rangePrefix = `range-${year}-${month}-`;
    return Object.entries(notes)
      .filter(([k]) => k.startsWith(prefix) || k.startsWith(rangePrefix))
      .filter(([, v]) => v.trim())
      .map(([k, v]) => ({ key: k, text: v }));
  }, [notes]);

  return { getNoteKey, getNote, setNote, deleteNote, getMonthNotes, activeNoteKey, setActiveNoteKey };
}
