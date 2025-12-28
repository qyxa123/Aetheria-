# Aetheria v2 — Dream & Life Path Visualizer

```
      _   _      _                 _         
  ___| |_| | ___| |__   ___   ___ | |_ _   _ 
 / _ \ __| |/ _ \ '_ \ / _ \ / _ \| __| | | |
|  __/ |_| |  __/ | | | (_) | (_) | |_| |_| |
 \___|\__|_|\___|_| |_|\___/ \___/ \__|\__, |
                                       |___/ 
```

Aetheria v2 turns your dream or goal into a bilingual psychoanalysis, symbolic breakdown, art direction, and a generated visual. It’s designed for user-owned API keys with a stunning, responsive UI.

## Features
- User-owned keys (DeepSeek, OpenAI, custom compatible providers)
- Settings modal (API Key, Base URL, Model Name, Image Provider)
- Art style presets (Cyberpunk, Ghibli, Oil Painting, Surrealism, Minimalist Sketch)
- Dream Gallery saved locally
- Ambient soundtrack (optional)
- Bento Grid & Glassmorphism 2.0, 60fps-friendly animations
- Export PNG of your personalized analysis and image

## Quick Start
1. Install dependencies:
   - `npm install`
2. Run development:
   - `npm run dev` → open http://localhost:3000
3. Open the Settings modal and enter:
   - API Key
   - Base URL (e.g., `https://api.deepseek.com/v1` or `https://api.openai.com/v1`)
   - Model Name (e.g., `deepseek-chat`, `gpt-4o-mini`)
   - Image Provider (`openai` for DALL·E 3, or `pollinations` for free images)

No secrets are stored server-side; settings live in your browser’s localStorage.

## Deploy to Vercel
- One-click deploy: Create a new project on Vercel and import this repository
- Set Build Command: `next build`
- Environment variables are not required; users configure in Settings client-side
- After deployment, your users can paste their own API keys and use the app instantly

## Get API Keys
- DeepSeek: https://www.deepseek.com/ (account + API key)
- OpenAI: https://platform.openai.com/account/api-keys

Use the appropriate Base URL and Model Name for your provider.

## Roadmap
- Multi-provider image generation adapters
- Advanced prompt templating with multilingual tuning
- Sharable gallery cards and social export
- Theme customization and accessibility improvements

## License
MIT — see LICENSE

