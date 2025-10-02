import "dotenv/config";
import express from "express";
import cors from "cors";
import todosRouter from "./routes/todos.js";

const app = express();
const PORT = Number(process.env.PORT) || 2137;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/todos", todosRouter);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
