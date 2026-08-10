# VeriCareer Backend

This backend is merged into the original VeriCareer frontend project.

## Structure

backend/
- config/db.js
- config/index.js
- controllers/
- routes/
- models/
- middleware/
- data/
- server.js

## Job CRUD

GET `/api/jobs`  
GET `/api/jobs/:id`  
POST `/api/jobs`  
PUT `/api/jobs/:id`  
DELETE `/api/jobs/:id`

## Job filters

`GET /api/jobs?q=react&location=Delhi&category=Engineering&workMode=Remote&sort=latest&page=1&limit=6`

Supported:
- search `q`
- location
- category
- workMode
- sort: latest / salary / title
- pagination

## Other CRUD

Companies, applications and users also have GET/POST/PUT/DELETE endpoints.

## Run

```bash
npm install
npm start
```

No `.env` file is used. Runtime config is in `config/index.js`.
