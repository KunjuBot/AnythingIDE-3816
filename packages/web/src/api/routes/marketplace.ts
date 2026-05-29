import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { eq } from "drizzle-orm";

export const marketplace = new Hono()
  .get("/", async (c) => {
    const items = await db.select().from(schema.marketplaceItems);
    return c.json({ items }, 200);
  })
  .post("/", async (c) => {
    const body = await c.req.json();
    const [item] = await db.insert(schema.marketplaceItems).values(body).returning();
    return c.json({ item }, 201);
  })
  .patch("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const body = await c.req.json();
    const [item] = await db.update(schema.marketplaceItems).set(body).where(eq(schema.marketplaceItems.id, id)).returning();
    return c.json({ item }, 200);
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"));
    await db.delete(schema.marketplaceItems).where(eq(schema.marketplaceItems.id, id));
    return c.json({ success: true }, 200);
  });
