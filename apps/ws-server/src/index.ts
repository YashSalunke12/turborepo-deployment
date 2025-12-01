import { WebSocket, WebSocketServer } from "ws";
import { prisma } from "@repo/db";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", async (sokcet: WebSocket) => {
  await prisma.user.create({
    data: {
      username: Math.random().toString(),
      password: Math.random().toString(),
    },
  });
  sokcet.send("Hi there you are connected to the server");
});
