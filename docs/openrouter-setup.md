# OpenRouter Setup Guide

## Overview

As of this version, clawdis uses [OpenRouter](https://openrouter.ai) with the Kimi K2 Thinking model as the default AI provider. OpenRouter provides access to multiple AI models through a unified API, offering significant cost savings compared to direct provider access.

## Why OpenRouter and Kimi K2?

### Cost Savings
- **Kimi K2**: $0.40/M input tokens, $1.75/M output tokens
- **Claude Opus 4.5**: $15/M input tokens, $75/M output tokens
- **Savings**: ~97% cheaper for both input and output tokens

### Capabilities
- **Context window**: 262,144 tokens (31% larger than Claude Opus)
- **Max output**: 65,535 tokens
- **Reasoning**: Supports extended thinking mode
- **API**: OpenAI-compatible format

### Limitations
- **Input types**: Text only (no image support)
- **Caching**: Not currently supported

## Getting Your API Key

1. Visit [openrouter.ai/keys](https://openrouter.ai/keys)
2. Sign up or log in to your account
3. Create a new API key
4. Copy the key (starts with `sk-or-v1-...`)

## Configuration

### Environment Variable (Recommended)

Add to your shell profile (`~/.zshrc`, `~/.bashrc`, `~/.profile`, etc.):

```bash
export OPENROUTER_API_KEY="sk-or-v1-your-key-here"
```

Then reload your shell:
```bash
source ~/.zshrc  # or whichever profile you edited
```

### For macOS Menubar App / Gateway

The gateway app needs the environment variable set in its launch environment. Options:

1. **Set globally**: Add to `~/.zshrc` and restart the app
2. **Launch agent**: Set in the launch agent plist (if applicable)
3. **Direct export**: Export before starting the gateway from terminal

### Verify Setup

Test that your API key is configured:

```bash
echo $OPENROUTER_API_KEY
```

Should output your key starting with `sk-or-v1-...`

## Using Kimi K2

### Default Behavior

With no configuration, clawdis now uses Kimi K2:

```bash
pnpm clawdis agent --message "Hello!" --thinking low
```

### Config Override

To explicitly set Kimi K2 in `~/.clawdis/clawdis.json`:

```json
{
  "agent": {
    "model": "openrouter/moonshotai/kimi-k2-thinking"
  }
}
```

### Runtime Model Switching

Switch models during a conversation:

```
/model openrouter/moonshotai/kimi-k2-thinking
```

Or switch to other models:

```
/model anthropic/claude-opus-4-5
/model openai/gpt-4o
```

## Switching Back to Claude

If you prefer to use Claude instead:

### Option 1: Config Override

Edit `~/.clawdis/clawdis.json`:

```json
{
  "agent": {
    "model": "anthropic/claude-opus-4-5"
  }
}
```

You'll also need `ANTHROPIC_API_KEY` set or OAuth login configured.

### Option 2: Per-Command

Use the `/model` directive in your message:

```
/model anthropic/claude-opus-4-5
```

## Troubleshooting

### "No API key found for provider 'openrouter'"

**Cause**: The `OPENROUTER_API_KEY` environment variable is not set or not accessible to the process.

**Solution**:
1. Verify the key is set: `echo $OPENROUTER_API_KEY`
2. Ensure you've reloaded your shell after adding it to your profile
3. For the menubar app, restart the application after setting the variable

### Model Not Found

**Cause**: The model ID is incorrect or not available in the Pi AI registry.

**Solution**: Ensure you're using the exact model ID: `moonshotai/kimi-k2-thinking`

### Rate Limits

OpenRouter has rate limits that vary by account tier. Check your [OpenRouter dashboard](https://openrouter.ai/settings) for current limits.

### Alternative Models

OpenRouter provides access to many models. To use a different one:

1. Browse available models at [openrouter.ai/models](https://openrouter.ai/models)
2. Set in config: `{"agent": {"model": "openrouter/provider/model-name"}}`

## Cost Monitoring

Monitor your OpenRouter usage:
1. Visit [openrouter.ai/activity](https://openrouter.ai/activity)
2. View per-request costs and total spend
3. Set budget alerts in your account settings

## Model Capabilities Reference

| Feature | Kimi K2 | Claude Opus 4.5 |
|---------|---------|------------------|
| Input tokens | 262k | 200k |
| Output tokens | 65k | 32k |
| Cost (input) | $0.40/M | $15/M |
| Cost (output) | $1.75/M | $75/M |
| Image support | No | Yes |
| Reasoning | Yes | Yes |
| Caching | No | Yes |
| API format | OpenAI | Anthropic |

## Additional Resources

- [OpenRouter Documentation](https://openrouter.ai/docs)
- [OpenRouter Models](https://openrouter.ai/models)
- [OpenRouter Pricing](https://openrouter.ai/docs#pricing)
- [Clawdis Configuration Docs](./configuration.md)
