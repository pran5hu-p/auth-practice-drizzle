# Auth Practice Notes

### Core Concepts implemented:
1. **Password Hashing:** Used `crypto.createHmac` with a 256-bit salt.
2. **JWT:** Stateless auth with `id`, `email`, and `role` in payload.
3. **RBAC:** Admin-only routes using `req.user.role` check.
4. **Drizzle Enums:** `pgEnum` for strict 'user'/'admin' roles.

### Routes Summary:
1. *POST /user/signup* - Register (include role in JSON body).
2. *POST /user/login* - Returns JWT.
3. *GET /admin/users* - Admin-only (requires Authorization: Bearer <token>).

### Commands to remember:
* `npx drizzle-kit push` - Sync schema to DB.
* `npx drizzle-kit studio` - View data in browser.

### Env Requirements:
* `DATABASE_URL`
* `JWT_SECRET`
