import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const events = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.events);
    return c.json({ events: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.events).values(body).returning();
    return c.json({ event: item }, 201);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.events).where(eq(schema.events.id, id));
    return c.json({ success: true }, 200);
  });
