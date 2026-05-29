import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const expenses = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.expenses);
    return c.json({ expenses: items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.expenses).values(body).returning();
    return c.json({ expense: item }, 201);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.expenses).where(eq(schema.expenses.id, id));
    return c.json({ success: true }, 200);
  });
