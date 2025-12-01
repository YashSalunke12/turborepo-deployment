import { WebSocket, WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (sokcet: WebSocket) => {
  console.log("user connected");
  sokcet.on("message", (message: Buffer) => {
    console.log(message.toString());
  });
});
