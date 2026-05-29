# Anything IDE - Build Plan

## What We're Building
A vibe coding IDE for college students — dark-themed, neon-accented, modern code editor aesthetic. Combines a code playground with 10 student-life features.

## Design Direction
- **Theme:** Dark IDE aesthetic — think VS Code meets Figma
- **Primary BG:** #0d1117 (GitHub dark)
- **Sidebar BG:** #161b22
- **Accent:** Electric cyan #00d4ff + Lime #39ff14
- **Font:** JetBrains Mono (code), Poppins (UI)
- **Cards:** Glassmorphic with subtle borders
- **Nav:** Collapsible sidebar with icon + label

## Pages / Screens (Web)
1. **Dashboard** — Welcome hub, quick stats, upcoming deadlines, recent activity
2. **Code Playground** — Monaco-style code editor with language selector (50+ langs), run button (simulated output), file tabs
3. **Schedule** — Weekly class schedule planner with time grid
4. **Assignments** — Kanban board (Todo/In Progress/Done) for tracking assignments
5. **Study Groups** — Create/join groups, group chat placeholder
6. **Events** — Campus event feed with categories
7. **Budget** — Expense tracker, split bills calculator
8. **Notes** — Markdown notes editor
9. **AI Helper** — Chat-style AI study assistant UI
10. **Jobs** — Internship/job tracker with status pipeline
11. **Wellbeing** — Habit tracker, daily mood check-in
12. **Marketplace** — Buy/sell classifieds feed

## Database Tables
- schedules (id, title, day, startTime, endTime, location, color, createdAt)
- assignments (id, title, description, dueDate, status, priority, createdAt)
- study_groups (id, name, subject, memberCount, createdAt)
- events (id, title, description, date, location, category, createdAt)
- expenses (id, title, amount, category, date, splitWith, createdAt)
- notes (id, title, content, createdAt, updatedAt)
- jobs (id, company, role, status, url, notes, appliedDate, createdAt)
- habits (id, name, frequency, createdAt)
- habit_logs (id, habitId, date, completed)
- marketplace_items (id, title, description, price, category, contact, createdAt)

## API Routes (all under /api)
- GET/POST /schedules
- GET/POST/PATCH/DELETE /assignments  
- GET/POST /study-groups
- GET/POST /events
- GET/POST /expenses
- GET/POST/PATCH/DELETE /notes
- GET/POST/PATCH /jobs
- GET/POST /habits, POST /habits/log
- GET/POST /marketplace

## Files to Create/Modify
- packages/web/src/api/database/schema.ts — all tables
- packages/web/src/api/routes/*.ts — route handlers
- packages/web/src/api/index.ts — mount all routes
- packages/web/src/web/pages/*.tsx — all 12 pages
- packages/web/src/web/components/layout.tsx — sidebar layout
- packages/web/src/web/app.tsx — all routes
- packages/web/src/web/styles.css — dark theme CSS vars
- design.md — design system doc
