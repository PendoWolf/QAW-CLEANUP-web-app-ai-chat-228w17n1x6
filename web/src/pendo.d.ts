// The Pendo agent, when loaded on the page, exposes trackAgent() for tracking AI agent interactions.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
