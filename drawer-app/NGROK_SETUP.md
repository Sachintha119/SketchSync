# Ngrok Setup Instructions

## How to use ngrok with your drawing board:

### Step 1: Start your servers

1. **Terminal 1 - Start WebSocket Server:**

   ```bash
   cd d:\VSCode\WebSocket\drawer-app
   npm run server
   ```

2. **Terminal 2 - Start Vite Dev Server:**
   ```bash
   cd d:\VSCode\WebSocket\drawer-app
   npm run dev
   ```

### Step 2: Create ngrok tunnels

3. **Terminal 3 - Expose WebSocket Server:**

   ```bash
   ngrok http 8888
   ```

   Copy the forwarding URL (e.g., `https://abc123.ngrok.io`)

4. **Terminal 4 - Expose Vite Server:**
   ```bash
   ngrok http 5173
   ```
   Copy the forwarding URL (e.g., `https://xyz789.ngrok.io`)

### Step 3: Update environment

Create a `.env` file with the ngrok WebSocket URL:

```
VITE_WS_URL=wss://abc123.ngrok.io
```

(Replace `abc123.ngrok.io` with your actual ngrok URL, and use `wss://` instead of `ws://`)

### Step 4: Restart Vite

Stop and restart the Vite server to pick up the new environment variable.

### Step 5: Share the frontend URL

Share the Vite ngrok URL (e.g., `https://xyz789.ngrok.io`) with others!

---

## Quick commands:

**WebSocket Server:**

```bash
npm run server
```

**Vite Dev Server:**

```bash
npm run dev
```

**Ngrok WebSocket:**

```bash
ngrok http 8888
```

**Ngrok Frontend:**

```bash
ngrok http 5173
```
