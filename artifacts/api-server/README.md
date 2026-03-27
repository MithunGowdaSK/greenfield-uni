Assistant API
=================

This small API proxy exposes an endpoint to call an OpenAI-compatible chat model securely from the frontend.

Setup
-----

1. Add your OpenAI API key as an environment variable in the environment where the API server runs:

   - Windows (PowerShell):

     $env:OPENAI_API_KEY = "sk-..."

   - Linux / macOS:

     export OPENAI_API_KEY="sk-..."

2. (Optional) Set the model you want to use via OPENAI_MODEL. Defaults to `gpt-3.5-turbo`.

Run
---

Start the api-server (from the `artifacts/api-server` directory):

pnpm install
pnpm run build
pnpm run start

Usage
-----

POST /api/assistant

Body (JSON):

  { "prompt": "Ask the assistant something" }

Response (JSON):

  { "reply": "Assistant text", "raw": { ... } }

Notes
-----
- Keep your OPENAI_API_KEY secret. Do not commit it to source control.
- This proxy is intentionally simple; for production add request rate limits, authentication, and streaming support.
