# Physical Ai Auth Service

This is the authentication service for the **Physical AI & Humanoid Robotics Textbook** project, built with **[Better Auth](https://better-auth.com)**. It operates as a "sidecar" service to handle authentication flows separately from the Python backend.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file from `.env.example` (if available) or set the following:

```ini
DATABASE_URL="postgresql://user:password@endpoint.neon.tech/neondb?sslmode=require"
BETTER_AUTH_SECRET="your-secret-key"
BETTER_AUTH_URL="http://localhost:3001" # or your deployed URL
```

### 3. Run Development Server

```bash
npm run dev
```

The auth server will start on the configured port (default is usually 4000 or defined in code).

## 🛠️ Tech Stack

- **Framework**: Node.js / Hono (or Express/Fastify depending on implementation)
- **Library**: Better Auth
- **Database**: PostgreSQL (Neon)

## 🔑 Features

- User Sign-up/Sign-in
- Session Management
- OAuth Providers (if configured)
- Type-safe Client Generation

## 📦 Build

```bash
npm run build
```

## 🚢 Deployment

Ensure you set the `BETTER_AUTH_URL` and `DATABASE_URL` in your deployment environment (e.g., Railway, Vercel).
