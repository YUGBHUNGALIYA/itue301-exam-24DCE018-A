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
The backend will be aligned with this response shape in Task 3.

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
- **AgentPanel build chunk:** run `npm run build` from `frontend`; capture the
  terminal output showing both `AgentPanel-*.js` and the main `index-*.js`.
- **Slow 3G chunk request:** in browser DevTools, open Network, select Slow 3G,
  sign in as an agent, then navigate to `/agent`; capture the AgentPanel chunk
  request appearing only when that route is opened.
- Postman, cache, notification-log, and MongoDB screenshots will be added to
  this checklist as Tasks 3–5 are implemented.
