import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq, and } from "drizzle-orm";

export const habits = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.habits);
    return c.json({ habits: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.habits).values(body).returning();
    return c.json({ habit: item }, 201);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.habits).where(eq(schema.habits.id, id));
    await db.delete(schema.habitLogs).where(eq(schema.habitLogs.habitId, id));
    return c.json({ success: true }, 200);
  })
  .get("/logs", async (c) => {
    const date = c.req.query("date");
    if (date) {
      const items = await db.select().from(schema.habitLogs).where(eq(schema.habitLogs.date, date));
      return c.json({ logs: items }, 200);
    }
    const items = await db.select().from(schema.habitLogs);
    return c.json({ logs: items }, 200);
  })
  .post("/logs", async (c) => {
    const body = await c.req.json();
    // Check if log exists for this habit+date
    const existing = await db.select().from(schema.habitLogs)
      .where(and(eq(schema.habitLogs.habitId, body.habitId), eq(schema.habitLogs.date, body.date)));
    if (existing.length > 0) {
      const [item] = await db.update(schema.habitLogs)
        .set({ completed: body.completed })
        .where(eq(schema.habitLogs.id, existing[0].id))
        .returning();
      return c.json({ log: item }, 200);
    }
    const [item] = await db.insert(schema.habitLogs).values(body).returning();
    return c.json({ log: item }, 201);
  });
