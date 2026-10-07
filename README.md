# Multi-Tenant SaaS Auth & API Quota Gateway

## The Problem
B2B API platforms (such as payment, SMS, or AI providers) serve multiple customer companies on one shared backend. Without strict workspace isolation, scoped API keys, and request quotas, one tenant can accidentally access another company's data or overwhelm the server and rack up infrastructure costs.

## What This Solves
A Node.js, TypeScript, and Express backend gateway providing:
- Isolated multi-tenant workspaces with role-based access control (Owner, Admin, Member)
- Secure user authentication (Argon2 password hashing + JWT access/refresh token rotation)
- Scoped, hashed API keys with Redis-backed rate limiting and monthly usage quotas

## Run Locally
1. `npm install`
2. `npm run dev`
3. Send `GET http://localhost:3000/api/v1/health`