// Use environment variable or default to localhost
const wsUrl = import.meta.env.VITE_WS_URL || "ws://localhost:8888";
const socket = new WebSocket(wsUrl);

// Generate a random id for this drawer
const userId = Math.random().toString(36).substring(7);

// Handle incoming messages
socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log("Received data from WebSocket:", data);
};

export { socket, userId };
