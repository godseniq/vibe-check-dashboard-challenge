export type Severity = 'Info' | 'Warning' | 'Critical';

export interface Incident {
  id: string;
  timestamp: string;
  message: string;
  severity: Severity;
}
