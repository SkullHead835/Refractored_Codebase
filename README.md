# Dev Confessions

An anonymous confession app for developers.

## Architecture
- `routes/` - HTTP routing only.
- `controllers/` - request/response handling.
- `services/` - business logic and in-memory storage.

## Endpoints
- GET `/api/v1/confessions`
- POST `/api/v1/confessions`
- GET `/api/v1/confessions/:id`
- GET `/api/v1/confessions/category/:cat`
- DELETE `/api/v1/confessions/:id`

## Environment
Copy `.env.example` to `.env` and configure:
```text
PORT=3000
DELETE_TOKEN=your-secret-token
```

## Run
```bash
npm install
npm start
```

## Live Deployment
Add the deployed URL here after deployment.

## Documentation
See `AUDIT.md` and `CHANGES.md`.
