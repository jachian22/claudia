// Defaults for agent metadata when upstream does not supply them.
// Model id uses pi-ai's built-in OpenRouter catalog.
export const DEFAULT_PROVIDER = "openrouter";
export const DEFAULT_MODEL = "moonshotai/kimi-k2-thinking";
// Context window: Kimi K2 supports ~262k tokens (per pi-ai models.generated.ts).
export const DEFAULT_CONTEXT_TOKENS = 262_144;
