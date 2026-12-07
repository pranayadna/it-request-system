# IT Request System

A web app for requesting, approving, and handing out company IT equipment (laptops, monitors, phones, and so on).

Employees request items from a catalog. Their manager approves or rejects each request. The IT team then fulfills approved requests from tracked inventory.

## How it works

```
Employee submits request ──► Manager approves / rejects ──► IT admin fulfills
      PENDING_MANAGER              APPROVED / REJECTED            FULFILLED
```

Every status change is saved in a request history, so each request shows a full timeline.

### Roles

| Role       | What they can do                                                              |
| ---------- | ----------------------------------------------------------------------------- |
| `EMPLOYEE` | Browse the **Catalog**, submit requests, track them in **My Requests**        |
| `MANAGER`  | Everything an employee can do, plus approve or reject team requests in **Approvals** |
| `IT_ADMIN` | Everything an employee can do, plus work the **Fulfillment queue** and manage **Inventory** |

### Inventory model

- **Inventory item**: a product type, such as "Dell Monitor 4K", with total and available stock and a stock status (`IN_STOCK`, `LOW_STOCK`, `OUT_OF_STOCK`).
- **Unit item**: one physical unit of that product. Each unit can be `IN_STOCK`, `ASSIGNED` (to a user), `IN_REPAIR`, or `RETIRED` (with a reason).

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions) with React 19 and TypeScript
- [PostgreSQL](https://www.postgresql.org) via [Prisma 7](https://www.prisma.io), using the `pg` driver adapter
- [Auth.js / NextAuth v5](https://authjs.dev): email and password login (bcrypt), JWT sessions
- [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) components
- React Hook Form and Zod for forms and validation

## Getting started

### Prerequisites

- Node.js 20 or later
- Docker (to run PostgreSQL locally), or your own PostgreSQL instance

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

| Variable        | Purpose                                                                 |
| --------------- | ----------------------------------------------------------------------- |
| `DATABASE_URL`  | Connection string the app uses at runtime                               |
| `DIRECT_URL`    | Direct connection string used by the Prisma CLI (migrations, seeding)   |
| `AUTH_SECRET`   | Secret for signing sessions. Generate one with `npx auth secret`        |
| `AUTH_URL`      | Base URL of the app, e.g. `http://localhost:3000`                       |
| `SEED_PASSWORD` | Password given to all demo users created by the seed script             |

The defaults in `.env.example` already match the Docker database below.

### 3. Start the database

```bash
docker compose up -d
```

This starts PostgreSQL 17 on `localhost:5432` with a database named `it_request_system`.

### 4. Run migrations and seed data

The Prisma config lives in `prisma7.config.ts`, so pass it with `--config`:

```bash
npx prisma migrate dev --config prisma7.config.ts
npx prisma db seed --config prisma7.config.ts
```

`migrate dev` also generates the Prisma client into `app/generated/prisma`.

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You will be sent to the login page.

## Demo accounts

The seed script creates three users. All of them use the password you set in `SEED_PASSWORD`.

| Name           | Email                 | Role       |
| -------------- | --------------------- | ---------- |
| Alice Employee | `alice@company.com`   | `EMPLOYEE` (reports to Bob) |
| Bob Manager    | `bob@company.com`     | `MANAGER`  |
| Charlie IT     | `charlie@company.com` | `IT_ADMIN` |

It also adds sample inventory: a MacBook Pro 16", a Dell 4K monitor, and a Samsung Galaxy A57, each with physical units.

To try the full flow: log in as Alice and request an item, log in as Bob and approve it, then log in as Charlie and fulfill it.

## Scripts

| Command         | What it does                                      |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Start the development server                      |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Run the production build                          |
| `npm run lint`  | Run ESLint                                        |

## Project structure

```
app/
  (auth)/login/              Login page
  (dashboard)/
    (employee)/              Catalog, My Requests, New request
    (manager)/approvals/     Manager approval queue
    (it-admin)/fulfillments/ IT fulfillment queue
    (it-admin)/inventory/    Inventory management
  requests/[id]/             Request detail and timeline
  api/auth/[...nextauth]/    Auth.js route handler
  generated/prisma/          Generated Prisma client (git-ignored)
components/                  UI components (layout, catalog, requests, shadcn/ui)
lib/
  actions/                   Server Actions (requests, approvals, fulfillment, inventory, login)
  data/                      Data-loading helpers
  auth.ts, auth.config.ts    Auth.js setup and role-aware session
  db.ts                      Prisma client instance
prisma/
  schema.prisma              Database schema
  migrations/                Migration history
  seed.ts                    Demo data
schemas/                     Zod validation schemas
proxy.ts                     Route protection (login required, admin-only routes)
```

## Deployment

The app is set up for [Vercel](https://vercel.com). Provide a hosted PostgreSQL database and set the same environment variables as above (except `SEED_PASSWORD`, unless you want to seed). `npm run build` generates the Prisma client automatically. Apply migrations to the production database with:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```
