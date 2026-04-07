import { Incident } from './types';

// In-memory store (persists across hot-reloads in dev if managed carefully, but resets on server restart)
export const incidentStore: Incident[] = [
  // pre-fill some dummy data for the vibe check
  {
    id: 'inc-1001',
    timestamp: new Date(Date.now() - 10000).toISOString(),
    message: 'System initialization successful.',
    severity: 'Info',
  },
];

export function getIncidents(): Incident[] {
  // Return the latest first
  return [...incidentStore].reverse();
}

export function addIncident(incident: Incident): void {
  incidentStore.push(incident);
  // Keep max 50 for memory
  if (incidentStore.length > 50) {
    incidentStore.shift();
  }
}
