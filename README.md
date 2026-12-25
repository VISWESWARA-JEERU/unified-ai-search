# Unified AI Search

A React and Vite frontend for agent-based enterprise and public information search.

## Development

```bash
npm install
npm run dev
```

## API configuration

The frontend uses demonstration responses by default. Configure a backend without exposing secrets:

```dotenv
VITE_API_MODE=production
VITE_API_BASE_URL=http://localhost:8000/api
```

Production mode submits search requests to `POST /search`. It does not fall back to fabricated responses when the backend is unavailable.
