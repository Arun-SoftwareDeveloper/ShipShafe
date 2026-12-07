# ShipShape Quick Start

1. **Prerequisites:** Node.js `>=20.19.0`, npm `>=10.x`, Docker Desktop (for MongoDB 7 & Redis 7).
2. **Install & Build:**
   ```bash
   cd shipshape
   npm install
   npm run build:packages
   ```
3. **Start Databases:**
   ```bash
   docker compose -f infrastructure/compose/docker-compose.yml up -d mongodb redis
   ```
4. **Seed Demo Account (Owner-Only Local Command):**
   ```bash
   npm run seed:demo --workspace=apps/api
   ```
   This creates `nexusoperations001@gmail.com` with a freshly generated one-time password printed to your terminal (only the bcrypt hash is stored in MongoDB).
5. **Run Apps:**
   ```bash
   npm run dev:api
   npm run dev:worker
   npm run dev:web
   ```
6. Open `http://localhost:3000` (and `/onboarding` for the 9-step beginner walkthrough).
