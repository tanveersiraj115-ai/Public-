# Kisan AI — Android-ready web app starter

## What is included
- Urdu / Punjabi (Shahmukhi) / English interface
- Crop photo upload and AI image analysis endpoint
- Crop records saved in the browser on the same device
- Current local weather using Open-Meteo and phone location permission
- Simple fertilizer area calculator
- Installable PWA manifest + service worker

## Run locally
1. Install Node.js 20 or newer.
2. Open this folder in a terminal and run:
   `npm install`
3. Copy `.env.example` to `.env` and add your API key:
   `OPENAI_API_KEY=your_key_here`
4. Start:
   `npm start`
5. Open `http://localhost:3000`

The AI diagnosis route uses OpenAI's Responses API with an image input. API usage may cost money. The API key stays on the server and must NEVER be placed in browser JavaScript.

## Put it online / Android
Deploy this Node app to an HTTPS hosting service. Then open its HTTPS address in Chrome on Android and choose **Install app** / **Add to Home screen**. This creates an installable PWA; it is not yet a signed Play Store APK. For Play Store publication, package the hosted PWA using a trusted Android wrapper (e.g. Trusted Web Activity), create signing keys, prepare privacy policy and store listing, and complete Google Play review.

## Important limitations
- Crop diagnosis is an AI-assisted preliminary assessment, not a lab test or a guaranteed diagnosis.
- Do not spray or apply pesticide solely on the basis of AI output. Confirm with local agriculture extension / qualified agronomist.
- Crop records currently stay in local browser storage on that phone; there is no cloud account or sync.
- Weather is supplied by Open-Meteo and requires location permission and internet.

## One-click-style deployment setup (Render)
1. Upload this project to a private GitHub repository.
2. In Render, create a new **Blueprint** and connect that repository.
3. Render reads `render.yaml`. Add `OPENAI_API_KEY` as a secret environment variable in the service settings.
4. Deploy, then open the generated HTTPS URL. Check `/health` returns `{ "ok": true }`.

Do not share your API key in chat, source code, GitHub, or screenshots. API calls are billed by the provider. The selected model name is configurable with `OPENAI_MODEL`; check current API model availability for your account before enabling paid usage.
