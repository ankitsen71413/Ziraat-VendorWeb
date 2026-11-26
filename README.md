# Ziraat Vendor Portal

Ziraat Vendor Portal is the web application vendors use to manage their work on the Ziraat agriculture platform. It brings vendor onboarding, product operations, customer and order workflows, business reporting, and support tools together in one responsive interface.

This repository contains the frontend application. The backend API is configured separately and is not included here.

## Features

- Vendor registration, profile completion, and account settings
- Product catalog and inventory management, including expired products
- Customer, order, and settlement workflows
- Sales, product, fee, credit, and report dashboards
- Notifications, help center, and support resources
- Responsive layouts for desktop and mobile screens
- Supporting agriculture and marketplace experiences for users

## Technology

- React 18 and Vite
- React Router for application routes
- Axios for API communication
- TanStack Query for server state and data fetching
- Material UI, Tailwind CSS, and Radix UI components
- Vite PWA plugin for progressive web app support

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Access to the Ziraat backend API for live data

## Getting started

Run these commands from the project root:

```bash
npm ci
```

Create a `.env.local` (or `.env`) file in the project root and configure the frontend environment variables:

```dotenv
# Required: base URL of the Ziraat backend API
VITE_BASE_URL=http://localhost:4000

# Notification API; use the backend URL if notifications share the same service
VITE_NOTIFICATION_INSTANCE_URL=http://localhost:4000

# API mode toggle: true for mock mode, false for live backend requests
VITE_USE_MOCK_API=false

# Optional integrations
VITE_GOOGLE_CLIENT_ID=
VITE_WEATHER_BASE_URL=
VITE_WEATHER_API_KEY=
VITE_DEFAULT_ROLE=user
```

Use the URLs and credentials supplied for your development environment. Vite loads environment variables when it starts, so restart the dev server after changing `.env.local`.

Start the development server:

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173` by default.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_BASE_URL` | Base URL used for requests to the Ziraat backend and its SignalR notification hub. |
| `VITE_NOTIFICATION_INSTANCE_URL` | Base URL for notification API requests. It can point to the same backend service. |
| `VITE_USE_MOCK_API` | Set to `true` to enable mock API handling; otherwise, requests use the configured services. |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth client ID used by the sign-in provider. |
| `VITE_WEATHER_BASE_URL` | Base URL for the weather service. |
| `VITE_WEATHER_API_KEY` | API key for the weather service. |
| `VITE_DEFAULT_ROLE` | Default application role when one is not supplied; defaults to `user`. |

Values exposed through `VITE_` are available to client-side code. Do not put private backend credentials or other server-side secrets in these variables.

For compatibility with existing environments, `VITE_ZIRAAT_BASE_URL` is still accepted when `VITE_BASE_URL` is not set. New environments should use `VITE_BASE_URL`.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build in `public_html/`. |
| `npm run preview` | Serve the production build locally for review. |

## Project structure

- `src/features/` — vendor, customer, account, and agriculture feature areas
- `src/api/` — API clients and request configuration
- `src/services/` — service functions for application data
- `src/routes/` — user and vendor route definitions
- `public/` — static assets and public data files

## Backend and deployment

The frontend expects a separately running Ziraat backend for live API data. Set `VITE_BASE_URL` to the backend's reachable URL before starting the development server or building the application. The production build is written to `public_html/`; deploy that directory to a static web host configured to serve the application entry point for client-side routes.
