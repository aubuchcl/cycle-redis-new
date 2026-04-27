const express = require("express");
const path = require("path");
const { createClient } = require("redis");

const PORT = process.env.PORT || 3000;
const REDIS_URL = process.env.REDIS_URL || "redis://redis:6379";
const COUNTER_KEY = "visits";

const app = express();
const redis = createClient({ url: REDIS_URL });

redis.on("error", (err) => console.error("Redis error:", err));

app.use(express.static(path.join(__dirname, "public")));

app.get("/count", async (_req, res) => {
  const value = await redis.get(COUNTER_KEY);
  res.json({ count: Number(value) || 0 });
});

app.post("/increment", async (_req, res) => {
  const count = await redis.incr(COUNTER_KEY);
  res.json({ count });
});

(async () => {
  await redis.connect();
  app.listen(PORT, () => console.log(`Listening on :${PORT}`));
})();
