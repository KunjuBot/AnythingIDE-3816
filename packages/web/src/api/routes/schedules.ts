import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const schedules = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.schedules);
    return c.json({ schedules: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.schedules).values(body).returning();
    return c.json({ schedule: item }, 201);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.schedules).where(eq(schema.schedules.id, id));
    return c.json({ success: true }, 200);
  });
