import { NextResponse } from 'next/server';
import { getIncidents, addIncident } from '@/lib/store';
import { classifyIncidentSeverity } from '@/lib/ai-classifier';
import { Incident } from '@/lib/types';

export async function GET() {
  const incidents = getIncidents();
  return NextResponse.json(incidents);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message } = body;
    
    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const severity = await classifyIncidentSeverity(message);
    
    const newIncident: Incident = {
      id: `inc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      message,
      severity
    };

    addIncident(newIncident);
    
    return NextResponse.json(newIncident, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
