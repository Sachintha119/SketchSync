# SketchSync (React + WebSocket)

Collaborative drawing board built with React, Vite, and WebSocket.

## Prerequisites

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run locally

Start frontend:

```bash
npm run dev
```

Start WebSocket server:

```bash
npm run server
```

- Frontend: http://localhost:5173/
- WebSocket: ws://localhost:8888

## Share publicly with ngrok

1. Start server and frontend in separate terminals:
   - `npm run server`
   - `npm run dev`
2. Expose WebSocket:
   - `npx ngrok http 8888`
3. Expose frontend:
   - `npx ngrok http 5173`
4. Create `.env` in project root:

```env
VITE_WS_URL=wss://YOUR_NGROK_WS_DOMAIN
```

5. Restart `npm run dev`.
6. Share the frontend ngrok URL.

## Notes

- WebSocket URL is read from `VITE_WS_URL` and falls back to `ws://localhost:8888`.
- Keep `npm run server` running while users are connected.
