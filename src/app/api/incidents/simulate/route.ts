import { NextResponse } from 'next/server';
import { addIncident } from '@/lib/store';
import { classifyIncidentSeverity } from '@/lib/ai-classifier';
import { Incident } from '@/lib/types';

const MOCK_MESSAGES = [
  "Routine database backup completed successfully.",
  "Memory usage spiked on Worker Node 3.",
  "Network latency increased by 200ms in region us-east.",
  "User traffic slightly dropped below threshold.",
  "Vibe shift detected: high error rate on auth service.",
  "All worker queues are processing smoothly.",
  "Process timeout warning during background job execution.",
  "Unexpected slowdown in API response times."
];

export async function POST() {
  const msg = MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)];
  const severity = await classifyIncidentSeverity(msg);
  
  const newIncident: Incident = {
    id: `inc-sim-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    message: msg,
    severity
  };

  addIncident(newIncident);
  return NextResponse.json(newIncident, { status: 201 });
}
