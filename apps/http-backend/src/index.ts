import express from "express";
import { prisma } from "@repo/db";
const app = express();

app.get("/", (req, res) => res.send("ok"));

app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const user = await prisma.user.create({
    data: {
      username,
      password,
    },
  });
  res.send("signup successfull");
});

app.listen(3001, () => console.log("server is running at port: 3000"));
