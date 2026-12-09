import express from "express";
import path from "node:path";
import sellersRouter from "./routes/sellers.js";
import assetsRouter from "./routes/assets.js";

const app = express();
app.use(express.json());
app.use("/api/sellers", sellersRouter);
app.use("/api/assets", assetsRouter);

const publicDir = process.env.PUBLIC_DIR || path.join(import.meta.dirname, "..", "dist");
app.use(express.static(publicDir));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong." });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

const PORT = process.env.PORT || 8099;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
