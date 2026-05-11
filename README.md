# Rian Tech Solutions

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
# Serve dist/ (e.g., npx serve dist)
```

## Deploy to Render
1. Push changes (includes render.yaml).
2. Render auto-deploys → npm ci && npm run build → serves dist/.

**Note:** NPM install verbose logs ("+") are normal. render.yaml optimizes build/prod serving.
Site: https://riantechsolutions.onrender.com

The \"@radix-ui/react-alert-dialog@1.1.15\" log was normal dependency installation output, not an error. Deploy successful.

