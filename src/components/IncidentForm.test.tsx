import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { IncidentForm } from './IncidentForm';

// Mock fetch
global.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ id: '1', message: 'Test message', severity: 'Info' })
  })
) as jest.Mock;

describe('IncidentForm', () => {
  it('submits form correctly', async () => {
    const handleNewIncident = vi.fn();
    render(<IncidentForm onNewIncident={handleNewIncident} />);
    
    const textarea = screen.getByPlaceholderText('E.g. The database is slowing down...');
    fireEvent.change(textarea, { target: { value: 'Test message' } });
    
    const btn = screen.getByText('Submit Incident');
    fireEvent.click(btn);
    
    expect(global.fetch).toHaveBeenCalledWith('/api/incidents', expect.any(Object));
  });
});
