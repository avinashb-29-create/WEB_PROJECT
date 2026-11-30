# Campus Lost and Found Portal

A full-stack student project starter/application for the Sai University Web Technology and Internet Programming assignment.

## Features
- Responsive home page with recent lost/found listings
- Registration, login, JWT authentication and protected routes
- Password hashing with bcrypt
- Create, read, update and delete item reports
- Optional image upload (JPEG/PNG/WEBP/GIF, max 3 MB)
- Keyword, category, location and type filters; date sorting
- Submit claims; item owner/admin can approve or reject
- User dashboard for own listings and claims
- Admin statistics and administrative item/claim endpoints
- MongoDB persistence and JSON REST API

## Requirements
- Node.js 18+ (LTS recommended)
- MongoDB local installation OR MongoDB Atlas account
- npm

## Setup
1. Extract the ZIP and open this folder in VS Code.
2. Open the terminal in the project directory.
3. Install packages:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env`.
5. Set `MONGO_URI` and a long random `JWT_SECRET` in `.env`.
   - Local example: `mongodb://127.0.0.1:27017/campusLostFound`
   - Atlas: paste your own Atlas connection string.
6. Seed 10 sample items and demo accounts:
   ```bash
   npm run seed
   ```
7. Start:
   ```bash
   npm run dev
   ```
8. Open http://localhost:3000

## Demo accounts (local demonstration only)
- Student: `student@campus.edu` / `Student@123`
- Admin: `admin@campus.edu` / `Admin@123`

Change these passwords and remove demo accounts/data before any public deployment. Never commit `.env`.

## Main API endpoints
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Login | Current user |
| POST | `/api/auth/logout` | Login | Logout instruction (client removes JWT) |
| GET | `/api/items` | Public | Search/filter listings |
| GET | `/api/items/:id` | Public | Retrieve one item |
| GET | `/api/items/mine` | Login | Own listings |
| POST | `/api/items` | Login | Create item |
| PUT | `/api/items/:id` | Owner/admin | Update item |
| DELETE | `/api/items/:id` | Owner/admin | Delete item |
| PATCH | `/api/items/:id/status` | Owner/admin | Update item status |
| POST | `/api/claims` | Login | Submit claim |
| GET | `/api/claims/mine` | Login | Claims submitted by me |
| GET | `/api/claims/received` | Login | Claims on my listings |
| PATCH | `/api/claims/:id/review` | Owner/admin | Approve/reject claim |
| GET | `/api/admin/stats` | Admin | Dashboard statistics |
| GET | `/api/admin/items` | Admin | All listings |
| GET | `/api/admin/claims` | Admin | All claims |

For protected endpoints add header: `Authorization: Bearer YOUR_JWT_TOKEN`.

## Postman
Import `postman/Campus-Lost-Found.postman_collection.json` into Postman. Run health check, register/login, copy the returned token into the collection `token` variable, create an item, copy its `_id` into `itemId`, then run retrieval/update/claim cases. The unauthorized and invalid-input requests should return 401 and 400 respectively. Capture your own screenshots of actual test results for submission.

## Deployment notes
Deploy the Node application to an instructor-approved host and use MongoDB Atlas. Configure `MONGO_URI`, `JWT_SECRET`, and `PORT` as environment variables in the host dashboard. Set the start command to `npm start`. Persistent uploads require a host with persistent disk or use a cloud image-storage service; the included local upload folder may be ephemeral on some hosts.

## Important project work before submission
- Confirm the exact official Sai University report template and apply it; the included `report/REPORT-GUIDE.md` is only a content guide, not a substitute for the prescribed format.
- Replace sample data with your own campus-appropriate sample records.
- Add your name, screenshots, deployment URL and GitHub URL.
- Test all endpoints in Postman and retain real evidence.
- Review and understand every file; be ready to explain and modify your code in viva.
- Disclose AI assistance according to your instructor's rules. Do not claim features/tests/deployment that you have not personally verified.
