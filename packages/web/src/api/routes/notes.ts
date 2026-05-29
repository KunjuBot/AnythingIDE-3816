import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const notes = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.notes);
    return c.json({ notes: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.notes).values(body).returning();
    return c.json({ note: item }, 201);
  })
  .patch("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const body = await c.req.json();
    const [item] = await db.update(schema.notes).set({ ...body, updatedAt: new Date() }).where(eq(schema.notes.id, id)).returning();
    return c.json({ note: item }, 200);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.notes).where(eq(schema.notes.id, id));
    return c.json({ success: true }, 200);
  });
