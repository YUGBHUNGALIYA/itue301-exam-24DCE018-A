# SwiftParcel Courier Booking & Tracking System

Examination project for `itue301-exam-24DCE018-A`.

## Frontend

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` to the Express server URL. The frontend
uses React, React Router, and `fetch`. Signed-in session data is held in memory.

The frontend expects successful API responses to contain `token` and `customer`
for login, `hubs` for `GET /api/v1/hubs`, `parcels` for
`GET /api/v1/parcels/my`, and `parcel` for booking and cancellation responses.

## Backend

1. Install MongoDB Community locally or create a MongoDB Atlas database.
2. From the project root, copy `.env.example` to `.env` and set `MONGO_URI`,
   `JWT_SECRET`, and `PORT`. Keep `.env` private; only `.env.example` is tracked.
3. In a terminal, run:

   ```powershell
   cd backend
   npm install
   npm run seed
   npm start
   ```

The backend also starts with `node server.js` from `backend`. It loads the root
`.env`, connects to MongoDB, and listens on the configured port (5000 by default).
Create a customer through `POST /api/v1/auth/register`; agent accounts are assigned
the `agent` role directly in MongoDB, not through the registration API. The seed
command upserts Surat and Ahmedabad operational hubs plus a non-operational
Vadodara hub.

The Mongoose models use the `Customer`, `Hub`, and `Parcel` collection names.
Parcel weight is limited to 0.1–30 kg, and hub pincodes must contain six digits.
The Parcel model also indexes customer parcels by newest creation time.
Database validation errors return 400 with field messages, duplicate keys return
409, and invalid MongoDB IDs return 400 without exposing raw database errors.

### API maturity

Level 2: the API exposes resource-oriented routes using HTTP methods and meaningful status codes.
It does not reach Level 3 because responses do not include hypermedia links describing available actions.

### API routes

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/hubs` | Public |
| PATCH | `/api/v1/hubs/:id` | Agent |
| POST | `/api/v1/parcels` | Customer |
| GET | `/api/v1/parcels/my` | Customer |
| PATCH | `/api/v1/parcels/:id/cancel` | Owner |
| PATCH | `/api/v1/parcels/:id/status` | Agent |

## Task 2: lazy-loading bundle measurement

Measured with `npm run build` in `frontend`; sizes are the uncompressed main JS
bundle reported by Vite.

| Build configuration | Main JS bundle | AgentPanel output |
| --- | ---: | --- |
| AgentPanel imported eagerly (before lazy loading) | 273.05 KB | Included in main bundle |
| AgentPanel loaded with `React.lazy` | 274.68 KB | Separate 0.38 KB chunk |

With this minimal placeholder panel, the dynamic-import overhead is larger than
the panel itself, so the main bundle grows slightly. The separate chunk is still
deferred until the agent route is opened.

## Screenshot checklist

- **My parcels with cards, status badges, and filter:** open `/my-parcels` after
  the backend and parcel records are available; capture the page with the filter
  and several cards visible.
- **Postman booking (201):** send `POST http://localhost:5000/api/v1/parcels`
  with a customer Bearer token and an operational hub ID; capture the request
  and `201 Created` response.
- **Postman validation error (400/409):** capture the JSON error response for
  an invalid weight or a duplicate registration.
- **AgentPanel build chunk:** run `npm run build` from `frontend`; capture the
  terminal output showing both `AgentPanel-*.js` and the main `index-*.js`.
- **Slow 3G chunk request:** in browser DevTools, open Network, select Slow 3G,
  sign in as an agent, then navigate to `/agent`; capture the AgentPanel chunk
  request appearing only when that route is opened.
- **Saved Parcel document:** open the `Parcel` collection in MongoDB Compass and
  capture a created parcel.
- **Cache headers and notification logs:** these Task 5 screenshots require
  `X-Cache: MISS` then `HIT`, and the backend request log before
  `[NOTIFY] done`.
