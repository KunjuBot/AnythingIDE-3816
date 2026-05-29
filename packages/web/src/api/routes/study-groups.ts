import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const studyGroups = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.studyGroups);
    return c.json({ groups: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.studyGroups).values(body).returning();
    return c.json({ group: item }, 201);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.studyGroups).where(eq(schema.studyGroups.id, id));
    return c.json({ success: true }, 200);
  });
