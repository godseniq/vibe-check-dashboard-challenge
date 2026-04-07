# Vibe-Check Incident Dashboard

An AI-accelerated 60-Minute MVP for the Vibe-Check challenge. 
Provides a real-time system monitoring dashboard that classifies incident text using simulated AI heuristics.

## How to Run
1. `npm install`
2. `npm run dev`
3. Access `http://localhost:3000`

## AI Scaffold & Debug Journey

The entire repository was structured and generated rapidly using an Agentic AI (Google Gemini 3.1 Pro via Antigravity).

- **Planning phase:** AI was prompted to evaluate the Next.js tech stack due to time constraints, quickly recognizing that Next.js App Router eliminates the need for separate frontend/backend deployments and complex cross-origin requests. CSS modules were chosen to guarantee aesthetic delivery in pure CSS.
- **Mock AI Layer:** Built heuristics based inference function instead of real Anthropic hookup to avoid key management overhead, demonstrating the service layer contract clearly while fulfilling the requirement.
- **Testing:** The Agent wrote setup logic for Vitest + jsdom + testing-library simultaneously and linked it appropriately without having to break flow.
- **Workflow:** The AI directly generated and placed the CSS, TypeScript logic, and REST routes while monitoring background installation loops to maximize the 60 minutes limit effectively.
