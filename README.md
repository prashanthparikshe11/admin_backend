MITRA Admin Backend
===================

Setup
-----
1) Copy `.env.example` to `.env` and set `MONGODB_URI`.
2) Install dependencies:
   - `npm install express mongoose cors dotenv morgan helmet express-rate-limit`
3) Optional: add `migrate-mongo` for migrations.
4) Start server:
   - `node src/server.js`
5) Seed database:
   - `node seed/seed.js`

Notes
-----
- Endpoints follow `docs/openapi.yaml`.
- Request logs append to `../logs/mitra.log`.
