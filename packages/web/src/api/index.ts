import { Hono } from "hono";
import { cors } from "hono/cors";
import { schedules } from "./routes/schedules";
import { assignments } from "./routes/assignments";
import { studyGroups } from "./routes/study-groups";
import { events } from "./routes/events";
import { expenses } from "./routes/expenses";
import { notes } from "./routes/notes";
import { jobs } from "./routes/jobs";
import { habits } from "./routes/habits";
import { marketplace } from "./routes/marketplace";

const app = new Hono()
  .basePath("api")
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true, exposeHeaders: ["set-auth-token"] }))
  .get("/ping", (c) => c.json({ message: `Pong! ${Date.now()}` }, 200))
  .get("/health", (c) => c.json({ status: "ok" }, 200))
  .route("/schedules", schedules)
  .route("/assignments", assignments)
  .route("/study-groups", studyGroups)
  .route("/events", events)
  .route("/expenses", expenses)
  .route("/notes", notes)
  .route("/jobs", jobs)
  .route("/habits", habits)
  .route("/marketplace", marketplace);

export type AppType = typeof app;
export default app;
