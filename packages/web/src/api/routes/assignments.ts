import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const assignments = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.assignments);
    return c.json({ assignments: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.assignments).values(body).returning();
    return c.json({ assignment: item }, 201);
  })
  .patch("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const body = await c.req.json();
    const [item] = await db.update(schema.assignments).set(body).where(eq(schema.assignments.id, id)).returning();
    return c.json({ assignment: item }, 200);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.assignments).where(eq(schema.assignments.id, id));
    return c.json({ success: true }, 200);
  });
