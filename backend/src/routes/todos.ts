import { Router } from "express";
import { z } from "zod";
import { db } from "../db/client.js";
import { todos } from "../db/schema.js";
import { desc, eq } from "drizzle-orm";

const r = Router();

const CreateTodo = z.object({ title: z.string().min(1, "title is required") });
const UpdateTodo = z.object({
  title: z.string().min(1).optional(),
  done: z.boolean().optional(),
});

// GET /todos
r.get("/", async (_req, res) => {
  const rows = await db.select().from(todos).orderBy(desc(todos.id));
  res.json(rows.map((x) => ({ ...x, done: !!x.done })));
});

// GET /todos/:id
r.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [row] = await db.select().from(todos).where(eq(todos.id, id)).limit(1);
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json({ ...row, done: !!row.done });
});

// POST /todos
r.post("/", async (req, res) => {
  const parsed = CreateTodo.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });
  const [created] = await db
    .insert(todos)
    .values({ title: parsed.data.title })
    .returning();
  res.status(201).json({ ...created, done: !!created.done });
});

// PUT /todos/:id
r.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const parsed = UpdateTodo.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const patch: { title?: string; done?: number } = {};
  if (parsed.data.title !== undefined) patch.title = parsed.data.title;
  if (parsed.data.done !== undefined) patch.done = parsed.data.done ? 1 : 0;
  if (Object.keys(patch).length === 0)
    return res.status(400).json({ error: "No fields to update" });

  const updated = await db
    .update(todos)
    .set(patch)
    .where(eq(todos.id, id))
    .returning();
  if (updated.length === 0) return res.status(404).json({ error: "Not found" });
  const [u] = updated;
  res.json({ ...u, done: !!u.done });
});

// DELETE /todos/:id
r.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const deleted = await db
    .delete(todos)
    .where(eq(todos.id, id))
    .returning({ id: todos.id });
  if (deleted.length === 0) return res.status(404).json({ error: "Not found" });
  res.status(204).send();
});

export default r;
