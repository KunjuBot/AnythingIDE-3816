import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const jobs = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.jobs);
    return c.json({ jobs: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.jobs).values(body).returning();
    return c.json({ job: item }, 201);
  })
  .patch("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const body = await c.req.json();
    const [item] = await db.update(schema.jobs).set(body).where(eq(schema.jobs.id, id)).returning();
    return c.json({ job: item }, 200);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.jobs).where(eq(schema.jobs.id, id));
    return c.json({ success: true }, 200);
  });
