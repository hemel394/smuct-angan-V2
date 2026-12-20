# SMUCT Angan

Campus event management website with a REST API backend.

- `frontend/` - HTML, CSS, JavaScript website
- `backend/` - Node.js, Express, MongoDB (Mongoose), JWT authentication

## Run the backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and `JWT_SECRET`
4. `npm run seed` (optional sample events)
5. `npm run dev` (server on http://localhost:5000)

Make an admin: register a user, then `node utils/makeAdmin.js user@email.com`

## API endpoints
| Method | Route | Access |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET | /api/auth/me | logged in |
| GET | /api/events, /api/events/search?q=, /api/events/:id | public |
| POST, PUT, DELETE | /api/events, /api/events/:id | admin |
| POST, DELETE | /api/registrations/:eventId | logged in |
| GET | /api/registrations/my | logged in |
| GET | /api/registrations/event/:eventId | admin |
| POST | /api/volunteers | public |
| GET, PUT, DELETE | /api/volunteers | admin |
| POST | /api/contact | public |
| GET, DELETE | /api/contact | admin |

## Testing
Import `backend/postman/SMUCT-Angan.postman_collection.json` and the environment file into Postman, or run `npx newman run` on them.
