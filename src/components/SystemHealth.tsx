'use client';
import { Incident } from '@/lib/types';
import styles from './SystemHealth.module.css';

export function SystemHealth({ incidents }: { incidents: Incident[] }) {
  let status = 'Optimal';
  let glowClass = 'glow-info';
  let textClass = 'text-info';

  const recent = incidents.slice(0, 5);
  if (recent.some(i => i.severity === 'Critical')) {
    status = 'Critical Anomaly';
    glowClass = 'glow-critical';
    textClass = 'text-critical';
  } else if (recent.some(i => i.severity === 'Warning')) {
    status = 'Degraded';
    glowClass = 'glow-warning';
    textClass = 'text-warning';
  }

  return (
    <div className={`${styles.container} ${glowClass}`} data-testid="system-health">
      <h2 className={styles.title}>System Health</h2>
      <div className={`${styles.status} ${textClass}`}>
        {status}
      </div>
      <p className={styles.subtitle}>Analyzing last {recent.length === 0 ? 0 : recent.length} events</p>
    </div>
  );
}
