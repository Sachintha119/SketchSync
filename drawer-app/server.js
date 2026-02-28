import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8888 });

const clients = new Set();
const clientMeta = new Map();

function getClientIp(req) {
  const forwardedFor = req.headers["x-forwarded-for"];
  if (forwardedFor && typeof forwardedFor === "string") {
    return forwardedFor.split(",")[0].trim();
  }

  return req.socket.remoteAddress || "unknown";
}

wss.on("connection", (ws, req) => {
  const connectionId = Math.random().toString(36).slice(2, 10);
  const ip = getClientIp(req);
  const userAgent = req.headers["user-agent"] || "unknown";
  const connectedAt = new Date().toISOString();

  console.log(`[CONNECT] id=${connectionId} ip=${ip} at=${connectedAt}`);
  console.log(`[CONNECT] id=${connectionId} userAgent=${userAgent}`);

  clients.add(ws);
  clientMeta.set(ws, {
    connectionId,
    ip,
    userAgent,
    connectedAt,
    userId: null,
    lastSeenAt: connectedAt,
  });

  // Send a welcome message to the new client
  ws.send(JSON.stringify({ type: "welcome", message: "Connected to drawing board" }));

  // Handle incoming messages from clients
  ws.on("message", (data) => {
    try {
      const message = JSON.parse(data);
      const meta = clientMeta.get(ws);
      if (meta) {
        meta.lastSeenAt = new Date().toISOString();
        if (message?.userId) {
          meta.userId = message.userId;
        }
      }

      console.log("Received stroke data:", message);

      // Broadcast the stroke data to all connected clients
      clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(message));
        }
      });
    } catch (error) {
      console.error("Error parsing message:", error);
    }
  });

  // Handle client disconnect
  ws.on("close", () => {
    const meta = clientMeta.get(ws);
    if (meta) {
      console.log(
        `[DISCONNECT] id=${meta.connectionId} ip=${meta.ip} userId=${meta.userId || "unknown"} connectedAt=${meta.connectedAt} lastSeenAt=${meta.lastSeenAt}`
      );
    } else {
      console.log("Client disconnected");
    }

    clients.delete(ws);
    clientMeta.delete(ws);
  });

  // Handle errors
  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
  });
});

console.log("WebSocket server is running on ws://localhost:8888");
