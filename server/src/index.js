import "dotenv/config";
import cors from "cors";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { connectDB } from "./config/db.js";
import apiRouter from "./routes/api.js";
import { ensureSeedData } from "./services/store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(",") : true
  })
);
app.use(express.json());
app.use("/api", apiRouter);

const clientDist = path.resolve(__dirname, "../../dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.use((err, _req, res, _next) => {
  console.error("[api error]", err);
  res.status(500).json({ error: "Internal server error" });
});

async function start() {
  await connectDB();
  await ensureSeedData();
  app.listen(PORT, () => {
    console.log(`[server] Lockverse API listening on http://localhost:${PORT}`);
  });
}

start();
