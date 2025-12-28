# Aetheria v2 — Open Source & Pro

Professional, user-owned keys, stunning UI, and rich features.

## Quick Start
- Open the app, click “Settings” and paste:
  - API Key (DeepSeek/OpenAI/Proxy)
  - Base URL (e.g. `https://api.deepseek.com/v1`, `https://api.openai.com/v1`)
  - Model Name (e.g. `deepseek-chat`, `gpt-5`, `gpt-4o`)
  - Image Provider (`openai` or `pollinations`)
- Settings are stored locally (browser localStorage). No server-side keys.

Restart the dev server after changes.

## Provider Examples
- DeepSeek: Base URL `https://api.deepseek.com/v1`, Model `deepseek-chat`
- OpenAI: Base URL `https://api.openai.com/v1`, Model `gpt-5`
- Proxy/Local: Your proxy base URL + model name

## Image Options
- `IMAGE_PROVIDER=openai` — Uses DALL·E 3 via Images API.
- `IMAGE_PROVIDER=pollinations` — Uses pollinations.ai via URL (no key).

## Notes
- The adapter uses the OpenAI SDK with configurable `baseURL` and `apiKey`.
- If a provider does not support the Responses API, it falls back to Chat Completions.
- When `IMAGE_PROVIDER=openai`, images are generated using a separate image client. Set `IMG_API_KEY` or `OPENAI_API_KEY`, and optionally `IMG_BASE_URL` (defaults to `https://api.openai.com/v1`). If the image client is unavailable, it will fall back to `pollinations.ai`.

## Deploy to Vercel
- Import the repository on Vercel, no server secrets required.
- Runtime settings are user-provided in the Settings modal.

## Feature Roadmap
- Multi-image variations
- Session sharing links
- i18n UI
- Audio soundscapes mapped to vibe_check
