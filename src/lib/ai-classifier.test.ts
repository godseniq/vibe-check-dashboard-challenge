import { describe, it, expect } from 'vitest';
import { classifyIncidentSeverity } from './ai-classifier';

describe('AI Incident Classifier', () => {
  it('should classify "The system crashed" as Critical', async () => {
    const severity = await classifyIncidentSeverity('The system crashed');
    expect(severity).toBe('Critical');
  });

  it('should classify "Major vibe shift detected in DB" as Critical', async () => {
    const severity = await classifyIncidentSeverity('Major vibe shift detected in DB');
    expect(severity).toBe('Critical');
  });

  it('should classify "Requests are somewhat slow today" as Warning', async () => {
    const severity = await classifyIncidentSeverity('Requests are somewhat slow today');
    expect(severity).toBe('Warning');
  });

  it('should classify "Just logging a routine update" as Info', async () => {
    const severity = await classifyIncidentSeverity('Just logging a routine update');
    expect(severity).toBe('Info');
  });
});
