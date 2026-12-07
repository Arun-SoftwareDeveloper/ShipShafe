# ShipShape — Deployment Guide

## Prerequisites
- Node.js >= 20.19.0, npm >= 10.x
- Docker & Docker Compose (for MongoDB 7 and Redis 7)

## Quick Start (Local Development)
1. Copy `.env.example` to `.env` and configure secrets (`JWT_SECRET`, `ENCRYPTION_KEY`).
2. Start infrastructure: `docker compose -f infrastructure/compose/docker-compose.yml up -d mongodb redis`
3. Install dependencies: `npm install`
4. Build shared packages: `npm run build:packages`
5. Start development servers: `npm run dev`
6. Open `http://localhost:3000` (Web) and `http://localhost:4000/health` (API).
