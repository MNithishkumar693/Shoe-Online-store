# Custom Shoe Store - Full Stack

Monorepo with backend (Node.js/Express/TypeScript + MongoDB) and frontend (React + Vite + TypeScript).

## Prerequisites
- Node.js 18+
- MongoDB running locally (default: mongodb://localhost:27017)

## Getting started

### Backend
```
cd backend
npm install
# configure env (optional)
# copy .env.example to .env and set MONGO_URI, JWT_SECRET, CLIENT_ORIGIN
npm run seed
npm run dev
```
API: http://localhost:4000/api/health

### Frontend
```
cd frontend
npm install
npm run dev
```
App: http://localhost:5173

## Environment
Create `backend/.env`:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/custom_shoe_dev
JWT_SECRET=change_me
CLIENT_ORIGIN=http://localhost:5173
```

## Notes
- Seed script adds one product, multiple materials, colors, and an admin user.
- **Admin Login**: email: `admin@example.com`, password: `admin123`
- Full UI with Tailwind CSS styling
- Admin pages for managing products, materials, colors, and orders
- Customizer with zone-based material/color selection
- User authentication and role-based access


