'use client';
import { useEffect, useState, useRef } from 'react';
import { Incident } from '@/lib/types';
import { IncidentForm } from '@/components/IncidentForm';
import { SystemHealth } from '@/components/SystemHealth';
import styles from './page.module.css';

export default function Home() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const simInterval = useRef<NodeJS.Timeout | null>(null);

  const fetchIncidents = () => {
    fetch('/api/incidents')
      .then(res => res.json())
      .then(data => {
        setIncidents(data);
        setLoading(false);
      })
      .catch(console.error);
  };

  // Initial fetch and auto-refresh polling
  useEffect(() => {
    fetchIncidents();
    const interval = setInterval(fetchIncidents, 3000); // Real-time poll every 3s
    return () => clearInterval(interval);
  }, []);

  // Simulation effect
  useEffect(() => {
    if (simulating) {
      simInterval.current = setInterval(() => {
        fetch('/api/incidents/simulate', { method: 'POST' }).then(fetchIncidents);
      }, 5000);
    } else if (simInterval.current) {
      clearInterval(simInterval.current);
    }
    return () => {
      if (simInterval.current) clearInterval(simInterval.current);
    };
  }, [simulating]);

  const handleNewIncident = (inc: Incident) => {
    setIncidents(prev => [inc, ...prev.filter(i => i.id !== inc.id)]);
  };

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Vibe-Check Command Center</h1>
      </header>

      <div className={styles.grid}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <SystemHealth incidents={incidents} />
          
          <div className={styles.panel} style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 1rem 0' }}>Bot Simulation</h3>
            <button 
              onClick={() => setSimulating(!simulating)}
              style={{
                background: simulating ? 'var(--accent-critical)' : 'transparent',
                color: simulating ? '#fff' : 'var(--text-main)',
                border: '1px solid var(--glass-border)',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s ease'
              }}
            >
              {simulating ? '⏹ Stop Generating Logs' : '▶ Start Auto-Logs'}
            </button>
          </div>

          <div className={styles.panel}>
            <IncidentForm onNewIncident={handleNewIncident} />
          </div>
        </div>

        <div className={styles.panel} style={{ maxHeight: '800px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
            <h2 style={{margin: 0}}>Live Incident Stream</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <span style={{ 
                display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', 
                background: 'var(--accent-info)', boxShadow: '0 0 8px var(--accent-info)',
                animation: 'pulse 2s infinite'
              }}></span>
              Real-time sync
            </div>
          </div>
          
          {loading ? <p style={{color: 'var(--text-muted)'}}>Connecting to stream...</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
              {incidents.length === 0 ? <p style={{color: 'var(--text-muted)'}}>No incidents reported yet.</p> : null}
              {incidents.map((inc) => (
                <div key={inc.id} style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  background: 'rgba(0,0,0,0.4)',
                  borderLeft: `4px solid var(--accent-${inc.severity.toLowerCase()})`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  animation: 'fadeIn 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span style={{
                      color: `var(--accent-${inc.severity.toLowerCase()})`, 
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}>{inc.severity}</span>
                    <span>{new Date(inc.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div style={{ fontSize: '1.1rem', lineHeight: '1.4' }}>{inc.message}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </main>
  );
}
