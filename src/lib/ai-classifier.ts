import { Severity } from './types';

/**
 * Mocks an AI-based text classifier.
 * In a real scenario, this would call OpenAI/Anthropic APIs.
 * 
 * Heuristic based assignment:
 * - Critical: "crash", "down", "outage", "fail", "vibe shift"
 * - Warning: "slow", "lag", "latency", "weird", "timeout"
 * - Info: default
 */
export async function classifyIncidentSeverity(message: string): Promise<Severity> {
  const normalized = message.toLowerCase();
  
  // Simulate AI network delay (200-500ms)
  await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));
  
  if (/(crash|down|outage|fail|vibe shift)/i.test(normalized)) {
    return 'Critical';
  }
  
  if (/(slow|lag|latency|weird|timeout|warning)/i.test(normalized)) {
    return 'Warning';
  }
  
  return 'Info';
}
