# BikeBolt Frontend

BikeBolt Frontend is a React + Vite commerce UI focused on bike parts browsing, product discovery, cart flow, and authentication-ready screens.

## Documentation Hub

Primary production documentation:

- [docs/PRODUCTION_DOCUMENTATION.md](docs/PRODUCTION_DOCUMENTATION.md)
- [docs/MERN_FEATURE_IMPLEMENTATION_BLUEPRINT.md](docs/MERN_FEATURE_IMPLEMENTATION_BLUEPRINT.md)

This document includes:

- System architecture diagrams
- Route and feature flow diagrams
- Technical weak-point analysis
- Production readiness checklist
- Risk register and remediation roadmap
- Operational runbook

MERN full implementation blueprint includes:

- Full Auth design (register/login/refresh/logout/reset)
- End-to-end feature list for customer and admin
- MongoDB data model blueprint
- API contract standards and endpoint map
- Frontend and backend folder architecture
- Phase-wise frontend-to-backend delivery roadmap

## Quick Start

Prerequisites:

- Node.js 20+
- pnpm 9+

Install dependencies:

```bash
pnpm install
```

Run development server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Preview production build:

```bash
pnpm preview
```

Lint codebase:

```bash
pnpm lint
```

## Current Functional Scope

- Home experience with hero, brand section, and category grids
- Product listing route with sidebar and product cards
- Single product detail page
- Interactive cart page with pricing calculations
- Login page UI flow

## Production Direction

The current repository provides strong UI scaffolding and routing structure, with production hardening tasks captured in the documentation hub, especially around:

- API integration
- Authentication and authorization
- Error handling and observability
- Test automation
- Route completeness and UX consistency
