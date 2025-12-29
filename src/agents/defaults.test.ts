import { describe, expect, it } from "vitest";
import {
  DEFAULT_CONTEXT_TOKENS,
  DEFAULT_MODEL,
  DEFAULT_PROVIDER,
} from "./defaults.js";

describe("Agent Defaults", () => {
  it("should use OpenRouter as default provider", () => {
    expect(DEFAULT_PROVIDER).toBe("openrouter");
  });

  it("should use Kimi K2 Thinking as default model", () => {
    expect(DEFAULT_MODEL).toBe("moonshotai/kimi-k2-thinking");
  });

  it("should set context window to Kimi K2's capacity", () => {
    expect(DEFAULT_CONTEXT_TOKENS).toBe(262_144);
  });
});
