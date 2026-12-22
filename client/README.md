# EcoClean

## Run locally

1. In `server`, create a `.env` file with `MONGO_URI` and `JWT_SECRET`.
2. Run `npm ci` and `npm run dev` in `server`.
3. Run `npm ci` and `npm run dev` in `client`.

The client uses `http://localhost:5000` by default. Set `VITE_API_URL` to the
backend origin to use another API; the client adds `/api` automatically.

## Deploy to Render

The repository root contains `render.yaml` for the backend web service and the
client static site. In Render, create a Blueprint from this repository and
provide the `MONGO_URI` value when prompted. Render generates `JWT_SECRET` and
connects the client to the backend automatically.
