# BikeBolt MERN Full Feature Documentation and Implementation Plan

## 1. Objective

This document defines a complete end-to-end MERN implementation blueprint for BikeBolt, covering all major product features from frontend behavior to backend APIs, data models, security, testing, and deployment.

Scope includes:

- Customer features
- Authentication and authorization
- Catalog and product detail
- Cart and checkout
- Order management
- Admin operations
- Observability, security, and DevOps readiness

---

## 2. Target MERN Architecture

```mermaid
flowchart LR
    U[Web Client React] --> BFF[Express API Layer]
    BFF --> AUTH[Auth Module]
    BFF --> USER[User Module]
    BFF --> CAT[Category Module]
    BFF --> PROD[Product Module]
    BFF --> CART[Cart Module]
    BFF --> ORD[Order Module]
    BFF --> PAY[Payment Module]
    BFF --> REV[Review Module]
    BFF --> ADM[Admin Module]

    AUTH --> MDB[(MongoDB)]
    USER --> MDB
    CAT --> MDB
    PROD --> MDB
    CART --> MDB
    ORD --> MDB
    PAY --> MDB
    REV --> MDB
    ADM --> MDB

    BFF --> REDIS[(Redis Cache/Session)]
    BFF --> MQ[Queue Worker Optional]
    BFF --> OBS[Logging and Monitoring]
```

## 2.1 Frontend Layering

```mermaid
graph TD
    Pages[Page Components] --> Features[Feature Components]
    Features --> Hooks[Custom Hooks]
    Hooks --> Services[API Services]
    Services --> Http[HTTP Client]
    Http --> API[Express REST API]

    Features --> Store[State Layer Redux Toolkit or Zustand]
    Store --> Persist[Local Persistence]
```

---

## 3. Feature Inventory

| Feature | Customer | Admin | Current UI State | Backend Needed |
|---|---|---|---|---|
| Authentication | Yes | Yes | Login page only | Full auth services |
| User Profile | Yes | Limited | Missing | User profile API + DB |
| Home/Banners | Yes | Yes | Present static | CMS/banner endpoints |
| Category Browsing | Yes | Yes | Present static | Category CRUD + listing |
| Product Listing | Yes | Yes | Present static | Product filtering and search |
| Product Details | Yes | Yes | Present static | Product by id + variants |
| Cart | Yes | No | Present local only | Persistent cart service |
| Checkout | Yes | No | Missing | Address, shipping, payment |
| Orders | Yes | Yes | Missing | Order lifecycle module |
| Wishlist | Yes | No | Missing | Wishlist endpoints |
| Reviews/Ratings | Yes | Yes | Missing | Review moderation APIs |
| Inventory | No | Yes | Missing | Inventory and stock APIs |
| Coupons/Promotions | Yes | Yes | Partial UI only | Coupon engine APIs |
| Admin Dashboard | No | Yes | Missing | Analytics and control APIs |

---

## 4. Authentication: Full End-to-End Design

## 4.1 Auth Feature Scope

- Register (email + phone optional)
- Login (email/password)
- Logout
- Refresh token rotation
- Forgot password
- Reset password
- Verify email
- Role-based access control (user, admin)
- Optional social login (Google)

## 4.2 Auth Sequence

```mermaid
sequenceDiagram
    participant Client
    participant API as Express API
    participant DB as MongoDB

    Client->>API: POST /api/v1/auth/login
    API->>DB: Find user by email
    DB-->>API: User document
    API->>API: Verify password hash
    API->>API: Generate access + refresh token
    API->>DB: Store refresh token hash/session
    API-->>Client: Access token + refresh cookie

    Client->>API: POST /api/v1/auth/refresh
    API->>DB: Validate refresh session
    API-->>Client: New access token
```

## 4.3 Auth API Contracts

### Register

- `POST /api/v1/auth/register`
- Request:

```json
{
  "name": "Abhishek",
  "email": "abhishek@example.com",
  "password": "Strong@123",
  "phone": "+919999999999"
}
```

- Response:

```json
{
  "success": true,
  "message": "Account created",
  "data": {
    "userId": "u_123",
    "emailVerified": false
  }
}
```

### Login

- `POST /api/v1/auth/login`
- Request:

```json
{
  "email": "abhishek@example.com",
  "password": "Strong@123"
}
```

- Response:

```json
{
  "success": true,
  "data": {
    "accessToken": "jwt_access_token",
    "user": {
      "id": "u_123",
      "name": "Abhishek",
      "email": "abhishek@example.com",
      "role": "user"
    }
  }
}
```

### Refresh

- `POST /api/v1/auth/refresh`
- Response returns new short-lived access token.

### Forgot Password

- `POST /api/v1/auth/forgot-password`

### Reset Password

- `POST /api/v1/auth/reset-password`

### Logout

- `POST /api/v1/auth/logout`

## 4.4 Auth Data Model

```mermaid
classDiagram
    class User {
      ObjectId _id
      string name
      string email
      string phone
      string passwordHash
      string role
      boolean isEmailVerified
      string status
      Date createdAt
      Date updatedAt
    }

    class AuthSession {
      ObjectId _id
      ObjectId userId
      string refreshTokenHash
      string deviceId
      string ip
      Date expiresAt
      Date createdAt
    }

    User "1" --> "many" AuthSession
```

## 4.5 Auth Security Controls

- Password hashing with bcrypt/argon2
- Access token short TTL (10-15 min)
- Refresh token rotation and revocation
- HTTP-only secure cookie for refresh token
- Rate limiting on login/reset endpoints
- Account lockout after repeated failures
- CSRF protection for cookie-based flows
- Audit logs for auth events

---

## 5. Feature-by-Feature MERN Implementation

## 5.1 Home and CMS Blocks

### Frontend

- Replace static hero, brand, and category arrays with API-driven sections.
- Add skeleton/loading and empty states.

### Backend

- Endpoints:
  - `GET /api/v1/home`
  - `PUT /api/v1/admin/home` (admin only)
- Collections: `home_sections`, `banners`, `brands`

## 5.2 Category and Product Listing

### Frontend

- Route: `/product/category/:categoryName`
- Query params: `page`, `limit`, `sort`, `minPrice`, `maxPrice`, `brand`, `inStock`
- Integrate sidebar filters with URL state.

### Backend

- Endpoints:
  - `GET /api/v1/categories`
  - `GET /api/v1/products`
  - `GET /api/v1/products/:id`

### Product Model

```json
{
  "_id": "p_123",
  "name": "Brembo Brake Kit",
  "slug": "brembo-brake-kit",
  "categoryId": "c_10",
  "brand": "Brembo",
  "price": 12500,
  "discountPrice": 10990,
  "stock": 48,
  "images": ["url1", "url2"],
  "rating": 4.7,
  "specifications": {
    "compatibility": ["Honda", "Yamaha"],
    "warranty": "12 months"
  },
  "isActive": true
}
```

## 5.3 Product Detail

### Frontend

- Resolve product by route param id/slug.
- Show dynamic gallery, offers, highlights, reviews.
- Add structured SEO tags.

### Backend

- Endpoint: `GET /api/v1/products/:id`
- Add optional endpoint: `GET /api/v1/products/:id/recommendations`

## 5.4 Cart

### Frontend

- Keep local optimistic state + sync with backend.
- Persist guest cart in localStorage and merge after login.

### Backend

- Endpoints:
  - `GET /api/v1/cart`
  - `POST /api/v1/cart/items`
  - `PATCH /api/v1/cart/items/:itemId`
  - `DELETE /api/v1/cart/items/:itemId`

### Cart Schema

```mermaid
erDiagram
    CART ||--o{ CART_ITEM : contains
    USER ||--|| CART : owns

    USER {
      ObjectId _id
      string email
    }

    CART {
      ObjectId _id
      ObjectId userId
      number subtotal
      number tax
      number shipping
      number discount
      number total
      Date updatedAt
    }

    CART_ITEM {
      ObjectId _id
      ObjectId cartId
      ObjectId productId
      number qty
      number unitPrice
      number lineTotal
    }
```

## 5.5 Checkout and Payment

### Frontend

- Steps:
  1. Address
  2. Shipping
  3. Payment
  4. Review
  5. Confirmation

### Backend

- Endpoints:
  - `POST /api/v1/checkout/validate`
  - `POST /api/v1/orders`
  - `POST /api/v1/payments/create-intent`
  - `POST /api/v1/payments/webhook`

### Payment Design

- Recommended gateway: Razorpay/Stripe abstraction layer
- Server validates final amount, never trust client totals

## 5.6 Orders

### Customer

- Order history, order detail, invoice download

### Admin

- Update status: `PLACED -> CONFIRMED -> PACKED -> SHIPPED -> DELIVERED`
- Handle cancel/refund

### APIs

- `GET /api/v1/orders`
- `GET /api/v1/orders/:id`
- `PATCH /api/v1/admin/orders/:id/status`

## 5.7 Wishlist

- `GET /api/v1/wishlist`
- `POST /api/v1/wishlist/items`
- `DELETE /api/v1/wishlist/items/:productId`

## 5.8 Reviews

- `GET /api/v1/products/:id/reviews`
- `POST /api/v1/products/:id/reviews`
- `PATCH /api/v1/admin/reviews/:id/moderate`

## 5.9 Admin Module

### Admin Features

- Manage categories, brands, products
- Manage stock
- Manage orders
- Manage coupons
- Dashboard analytics

### Admin APIs

- `POST /api/v1/admin/products`
- `PATCH /api/v1/admin/products/:id`
- `DELETE /api/v1/admin/products/:id`
- `GET /api/v1/admin/analytics/overview`

---

## 6. Data Model Master Overview

```mermaid
erDiagram
    USER ||--o{ AUTH_SESSION : has
    USER ||--o{ ADDRESS : has
    USER ||--o{ ORDER : places
    USER ||--|| CART : owns
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ REVIEW : receives
    ORDER ||--o{ ORDER_ITEM : includes
    PRODUCT ||--o{ ORDER_ITEM : referenced
    ORDER ||--|| PAYMENT : paid_by
    USER ||--o{ WISHLIST_ITEM : saves
    PRODUCT ||--o{ WISHLIST_ITEM : bookmarked
```

---

## 7. API Standardization Rules

- Base path: `/api/v1`
- Unified response envelope:

```json
{
  "success": true,
  "message": "",
  "data": {},
  "meta": {}
}
```

- Error envelope:

```json
{
  "success": false,
  "message": "Validation failed",
  "errorCode": "VALIDATION_ERROR",
  "errors": [
    { "field": "email", "message": "Invalid email" }
  ]
}
```

- Pagination contract: `page`, `limit`, `total`, `hasNext`
- Version APIs and avoid breaking contracts

---

## 8. Frontend Implementation Plan

## 8.1 Architecture Decisions

- State management: Redux Toolkit + RTK Query (recommended)
- Form handling: React Hook Form + Zod
- HTTP client: Axios with auth interceptor
- Routing: React Router protected route wrappers
- Error boundaries: global + route-level

## 8.2 Frontend Folder Blueprint

```txt
src/
  app/
    store/
    router/
  features/
    auth/
    home/
    products/
    cart/
    checkout/
    orders/
    profile/
    admin/
  shared/
    ui/
    hooks/
    lib/
    constants/
  services/
    apiClient.ts
    endpoints/
```

## 8.3 Frontend Milestones

1. Build auth screens and route guards
2. Integrate home + catalog APIs
3. Integrate product detail + recommendations
4. Build persistent cart + merge logic
5. Implement checkout and payment confirmation
6. Add profile + orders
7. Add admin dashboard

---

## 9. Backend Implementation Plan

## 9.1 Node/Express Structure

```txt
server/
  src/
    config/
    modules/
      auth/
      users/
      categories/
      products/
      cart/
      checkout/
      orders/
      payments/
      reviews/
      admin/
    middlewares/
    utils/
    app.ts
    server.ts
```

## 9.2 Backend Technical Standards

- Validation: Zod/Joi per request DTO
- Security: Helmet, CORS allowlist, rate limiter
- Logging: pino/winston + request IDs
- Persistence: Mongoose with schema indexes
- Testing: Jest + Supertest
- API docs: OpenAPI/Swagger generation

## 9.3 Backend Milestones

1. Auth module with session management
2. Category and product services
3. Cart and coupon engine
4. Checkout and payment workflow
5. Orders and notifications
6. Admin APIs and analytics

---

## 10. DevOps and Environments

## 10.1 Environments

- Local
- Staging
- Production

## 10.2 CI/CD Pipeline

```mermaid
flowchart LR
    GitPush[Git Push] --> CI[CI]
    CI --> Lint[Lint]
    CI --> Test[Test]
    CI --> Build[Build]
    Build --> Scan[Security Scan]
    Scan --> DeployStaging[Deploy Staging]
    DeployStaging --> E2E[E2E Smoke]
    E2E --> Approve[Manual Approval]
    Approve --> DeployProd[Deploy Production]
```

## 10.3 Observability

- Frontend error tracking (Sentry or equivalent)
- Backend structured logs with correlation IDs
- Uptime and API latency alerts
- Checkout funnel telemetry

---

## 11. Security and Compliance Checklist

- RBAC enforced on admin routes
- Input validation on all APIs
- Output sanitization and secure headers
- Secrets from environment vault
- Password policy and lockouts
- Session revocation on suspicious events
- Payment webhook signature verification
- Audit logs for admin mutations

---

## 12. Quality and Testing Strategy

## 12.1 Frontend

- Unit tests: utilities, hooks, reducers
- Component tests: forms, cart, filters
- E2E tests: login, browse, cart, checkout, order status

## 12.2 Backend

- Unit tests: services and business rules
- Integration tests: controller + DB
- Contract tests: request/response schemas

## 12.3 Required Critical Test Flows

1. Register -> verify email -> login -> refresh token
2. Browse category -> filter -> open product
3. Add to cart -> apply coupon -> checkout
4. Payment success webhook -> order confirmation
5. Admin stock update reflected in catalog

---

## 13. Phase-Wise Delivery Roadmap (16 Weeks)

```mermaid
gantt
    title BikeBolt MERN Execution Plan
    dateFormat  YYYY-MM-DD
    section Phase 1 Foundation
    Auth backend + frontend integration        :p1, 2026-03-24, 14d
    API client and app state architecture      :p2, after p1, 7d
    section Phase 2 Catalog
    Categories + products APIs and UI wiring   :p3, after p2, 14d
    Product detail and review read path        :p4, after p3, 7d
    section Phase 3 Commerce Core
    Cart persistence + coupon engine           :p5, after p4, 10d
    Checkout + payment intent/webhook          :p6, after p5, 14d
    section Phase 4 Post Purchase
    Orders, profile, address book              :p7, after p6, 10d
    section Phase 5 Operations
    Admin dashboard and moderation             :p8, after p7, 10d
    Observability, hardening, release gates    :p9, after p8, 10d
```

---

## 14. Feature Definition of Done

A feature is done only when all are complete:

- UI implementation complete with responsive behavior
- API contract finalized and documented
- Backend endpoint tested and deployed to staging
- Validation and error handling covered
- Logs/metrics added for the feature
- E2E scenario added for critical user path
- Product acceptance criteria signed off

---

## 15. Immediate Next Actions for Current Repository

1. Implement missing auth routes (`/auth/register`, `/auth/forgot-password`)
2. Create backend repository (Node/Express/Mongo) with Auth module first
3. Replace hardcoded product and category arrays with API calls
4. Add persistent cart service and token-based user session
5. Introduce test baseline (Vitest/RTL + Jest/Supertest + Playwright)

---

## 16. Executive Summary

BikeBolt currently has strong visual scaffolding but requires a full MERN service layer to become production-grade. The first priority is authentication and API foundation, followed by catalog integration, cart/checkout reliability, and order operations. This blueprint provides the complete implementation map for all features, including frontend behavior, backend architecture, security controls, and delivery milestones.
