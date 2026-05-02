# 🌱 Plantix AI — Smart Plant Disease Detection Platform

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Plant.id API key (free tier at https://plant.id)

---

### Backend Setup

```bash
cd backend
npm install
```

Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/plantix
JWT_SECRET=your_secret_key_here
PLANT_ID_API_KEY=your_plant_id_api_key
```

```bash
npm run dev
# Runs on http://localhost:5000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

---

## Features

| Feature | Status |
|---|---|
| AI Plant Disease Detection | ✅ |
| JWT Auth (Login/Signup) | ✅ |
| Admin Panel | ✅ |
| Detection History | ✅ |
| Disease Knowledge Base | ✅ |
| Farming Tips | ✅ |
| Security (XSS, SQLi, Rate Limit) | ✅ |
| Responsive Design | ✅ |

---

## Account System

- **First registered user** automatically becomes **Admin**
- All subsequent users are regular users
- Admin can manage users, view all detections, and add disease data

---

## API Endpoints

| Method | Endpoint | Auth |
|---|---|---|
| POST | /api/auth/signup | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/profile | User |
| POST | /api/detect | User |
| GET | /api/history | User |
| GET | /api/diseases | Public |
| GET | /api/admin/stats | Admin |
| GET | /api/admin/users | Admin |
| POST | /api/admin/diseases | Admin |

---

## Deployment

**Frontend** → Vercel: `vercel --prod` in `/frontend`

**Backend** → Render/Railway: set env vars in dashboard

---

## Security Features
- Helmet.js HTTP headers
- XSS sanitization
- MongoDB injection prevention
- Rate limiting (100 req/15min global, 10 req/15min on auth)
- bcrypt password hashing (12 rounds)
- JWT token authentication
- Role-based access control (user/admin)
