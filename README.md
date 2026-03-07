# NeonDesk — School + CRM SaaS (Cryptix-like)

**Real SaaS foundation**:
- Multi-tenant (shared DB + `tenant_id`)
- Auth: Register tenant + Login
- JWT (tenantId + role in token)
- Modules:
  - School: Students CRUD
  - CRM: Customers CRUD
- React UI: Cryptix-inspired (dark + lighter cards + neon green + micro-interactions)

---

## Run

### 1) Env
```bash
cp .env.example .env
```

### 2) Database
```bash
docker compose up -d
```

### 3) Backend
```bash
cd backend-java
mvn spring-boot:run
```

### 4) Frontend
```bash
cd frontend-react
npm install
npm run dev
```

Open: http://localhost:5173

---

## Demo (seed)

- email: `admin@demo.com`
- password: `admin123`

---

## API
- `POST /auth/register-tenant`
- `POST /auth/login`
- `GET /me`
- `GET/POST/PUT/DELETE /students`
- `GET/POST/PUT/DELETE /customers`

All `/students` and `/customers` are filtered by `tenantId` from JWT.
