'use client';
import { useState } from 'react';
import { Incident } from '@/lib/types';
import styles from './IncidentForm.module.css';

export function IncidentForm({ onNewIncident }: { onNewIncident: (inc: Incident) => void }) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      onNewIncident(data);
      setText('');
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Report Vibe Shift</h3>
      <textarea 
        aria-label="Incident message"
        value={text} 
        onChange={e => setText(e.target.value)} 
        placeholder="E.g. The database is slowing down..."
        className={styles.textarea}
        disabled={loading}
      />
      <button type="submit" disabled={loading} className={styles.button}>
        {loading ? 'Analyzing...' : 'Submit Incident'}
      </button>
    </form>
  );
}
