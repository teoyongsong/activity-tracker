import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, format } from 'date-fns';

type ActivityEntry = {
  id: number;
  activityTypeName: string;
  activityTypeColorHex: string | null;
  activityDate: string;
  durationMinutes: number;
  startTime: string;
  endTime: string;
  taskDescription: string | null;
};

type NewEntryForm = {
  activityTypeName: string;
  activityDate: string;
  startTime: string;
  endTime: string;
  taskDescription: string;
};

const API_BASE = 'http://localhost:8080/api';

const ACTIVITY_TYPES = ['Earning', 'Learning', 'Health', 'Leisure'];

export const App: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [entries, setEntries] = useState<ActivityEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<NewEntryForm>({
    activityTypeName: 'Earning',
    activityDate: format(new Date(), 'yyyy-MM-dd'),
    startTime: '09:00',
    endTime: '10:00',
    taskDescription: ''
  });

  const monthRange = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return { calendarStart, calendarEnd };
  }, [currentMonth]);

  useEffect(() => {
    const loadEntries = async () => {
      setLoading(true);
      setError(null);
      try {
        const startDate = format(startOfMonth(currentMonth), 'yyyy-MM-dd');
        const endDate = format(endOfMonth(currentMonth), 'yyyy-MM-dd');
        const res = await axios.get<ActivityEntry[]>(`${API_BASE}/activities`, {
          params: { startDate, endDate }
        });
        setEntries(res.data);
      } catch (e) {
        setError('Failed to load activities.');
      } finally {
        setLoading(false);
      }
    };
    loadEntries();
  }, [currentMonth]);

  const entriesByDate = useMemo(() => {
    const map: Record<string, ActivityEntry[]> = {};
    for (const entry of entries) {
      const date = entry.activityDate;
      if (!map[date]) {
        map[date] = [];
      }
      map[date].push(entry);
    }
    return map;
  }, [entries]);

  const handlePrevMonth = () => {
    const prev = new Date(currentMonth);
    prev.setMonth(prev.getMonth() - 1);
    setCurrentMonth(prev);
  };

  const handleNextMonth = () => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + 1);
    setCurrentMonth(next);
  };

  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setForm((f) => ({
      ...f,
      activityDate: format(day, 'yyyy-MM-dd')
    }));
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        activityTypeName: form.activityTypeName,
        activityDate: form.activityDate,
        startTime: form.startTime,
        endTime: form.endTime,
        taskDescription: form.taskDescription || null
      };
      const res = await axios.post<ActivityEntry>(`${API_BASE}/activities`, payload);
      setEntries((prev) => [...prev, res.data]);
      setForm((f) => ({ ...f, taskDescription: '' }));
    } catch (e) {
      setError('Failed to save activity.');
    }
  };

  const handleDelete = async (id: number) => {
    setError(null);
    try {
      await axios.delete(`${API_BASE}/activities/${id}`);
      setEntries((prev) => prev.filter((e) => e.id !== id));
    } catch (e) {
      setError('Failed to delete activity.');
    }
  };

  const renderCalendarCells = () => {
    const rows = [];
    let day = monthRange.calendarStart;
    while (day <= monthRange.calendarEnd) {
      const days = [];
      for (let i = 0; i < 7; i++) {
        const currentDay = day;
        const dateStr = format(currentDay, 'yyyy-MM-dd');
        const dayEntries = entriesByDate[dateStr] || [];
        const isCurrentMonth = currentDay.getMonth() === currentMonth.getMonth();
        const isSelected = format(currentDay, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
        days.push(
          <div
            key={currentDay.toISOString()}
            className={`day-cell ${isCurrentMonth ? '' : 'day-outside'} ${isSelected ? 'day-selected' : ''}`}
            onClick={() => handleDayClick(currentDay)}
          >
            <div className="day-number">{format(currentDay, 'd')}</div>
            <div className="day-activities">
              {dayEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="day-activity-pill"
                  style={{ backgroundColor: entry.activityTypeColorHex || '#ccc' }}
                  title={`${entry.activityTypeName}: ${entry.durationMinutes} min`}
                >
                  {entry.activityTypeName[0]}
                </div>
              ))}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="week-row" key={day.toISOString()}>
          {days}
        </div>
      );
    }
    return rows;
  };

  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const selectedDateEntries = entriesByDate[selectedDateStr] || [];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Activity Tracker</h1>
        <p>Track time spent on earning, learning, health, and leisure using a calendar view.</p>
      </header>

      <main className="app-main">
        <section className="calendar-section">
          <div className="calendar-header">
            <button onClick={handlePrevMonth}>&lt;</button>
            <div className="calendar-month-label">{format(currentMonth, 'MMMM yyyy')}</div>
            <button onClick={handleNextMonth}>&gt;</button>
          </div>
          <div className="calendar-grid">
            <div className="weekdays-row">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <div key={d} className="weekday-cell">
                  {d}
                </div>
              ))}
            </div>
            {renderCalendarCells()}
          </div>
          {loading && <div className="info-banner">Loading...</div>}
          {error && <div className="error-banner">{error}</div>}
        </section>

        <section className="details-section">
          <div className="panel">
            <h2>Add Activity</h2>
            <form onSubmit={handleSubmit} className="activity-form">
              <label>
                Type
                <select
                  name="activityTypeName"
                  value={form.activityTypeName}
                  onChange={handleFormChange}
                >
                  {ACTIVITY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Date
                <input
                  type="date"
                  name="activityDate"
                  value={form.activityDate}
                  onChange={handleFormChange}
                />
              </label>
              <label>
                Start time
                <input
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleFormChange}
                />
              </label>
              <label>
                End time
                <input
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleFormChange}
                />
              </label>
              <label>
                Task / Notes
                <textarea
                  name="taskDescription"
                  value={form.taskDescription}
                  onChange={handleFormChange}
                  placeholder="What did you work on?"
                />
              </label>
              <button type="submit" className="primary-button">
                Save Activity
              </button>
            </form>
          </div>

          <div className="panel">
            <h2>
              {format(selectedDate, 'EEEE, d MMM yyyy')}
            </h2>
            {selectedDateEntries.length === 0 && <p>No activities yet for this day.</p>}
            <ul className="entry-list">
              {selectedDateEntries.map((entry) => (
                <li key={entry.id} className="entry-item">
                  <div className="entry-color-dot" style={{ backgroundColor: entry.activityTypeColorHex || '#ccc' }} />
                  <div className="entry-main">
                    <div className="entry-title">
                      <strong>{entry.activityTypeName}</strong> – {entry.startTime.substring(0, 5)}–{entry.endTime.substring(0, 5)} ({entry.durationMinutes} min)
                    </div>
                    {entry.taskDescription && <div className="entry-notes">{entry.taskDescription}</div>}
                  </div>
                  <button className="danger-button" onClick={() => handleDelete(entry.id)}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

