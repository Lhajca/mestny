# 🔥 MESTONY Store — Setup Guide

## STEP 1 — Install dependencies
```
npm install
```

## STEP 2 — Delete old database (IMPORTANT)
Delete this file if it exists:
```
data/mestony.db
data/mestony.db-wal   (if exists)
data/mestony.db-shm   (if exists)
```

## STEP 3 — Seed the database
```
npm run seed
```
This adds your 2 products and creates the admin account.

## STEP 4 — Start
```
npm start
```

---

## Links
- Store:  http://localhost:3000
- Admin:  http://localhost:3000/admin
  - Username: admin
  - Password: mestony2024

---

## Products
- For My Ex — 180 MAD
- Zero To Hero — 180 MAD

---

## To add more products
Go to: http://localhost:3000/admin/products/new
